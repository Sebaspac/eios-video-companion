"use client";

import * as React from "react";

import {
  formatAccessCode,
  isCompleteAccessCode,
  isVideoLanguageCode,
  readLanguagePreference,
  writeLanguagePreference,
  type AccessRequest,
  type AccessResult,
  type AccessStatus,
  type VideoResult,
} from "@/lib/access";
import { RichText } from "@/components/brand/book-title";
import { content } from "@/lib/content";
import { VIDEO_LANGUAGES, type VideoLanguageCode } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { VideoSource } from "@/lib/video-sources";

import { AccessStepper, type AccessStep } from "./access-stepper";
import {
  CodeAccepted,
  CodeForm,
  ERROR_MESSAGES,
  type AccessErrorKind,
} from "./code-form";
import { LanguageSelect } from "./language-select";
import { PlayerStage, type StageState } from "./player-stage";

const ACCESS_HASH = "#access";
/** Roughly how long the smooth scroll to #access takes before the field gets focus. */
const SCROLL_SETTLE_MS = 450;
const REQUEST_TIMEOUT_MS = 15_000;

type VideoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; source: VideoSource | null }
  | { status: "error" };

type AccessFlowProps = {
  /** Server-rendered heading and intro, placed beside the stepper. */
  header: React.ReactNode;
};

/** Joins two sentences without doubling the punctuation of the first. */
function sentences(first: string, second: string): string {
  return /[.!?…]$/.test(first) ? `${first} ${second}` : `${first}. ${second}`;
}

function languageLabel(code: VideoLanguageCode): string {
  return VIDEO_LANGUAGES.find((entry) => entry.code === code)?.label ?? code;
}

/**
 * First browser language (navigator.languages, in the reader's order) whose
 * primary subtag is a video language: zh-Hant-TW → zh, pt-BR → pt.
 */
function detectBrowserLanguage(): VideoLanguageCode | undefined {
  try {
    const tags = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];
    for (const tag of tags) {
      const primary = tag?.toLowerCase().split("-")[0];
      if (isVideoLanguageCode(primary)) return primary;
    }
  } catch {
    // No navigator languages available: leave the choice to the reader.
  }
  return undefined;
}

/**
 * The access block's interactive island: code → language → player.
 *
 * Access is an httpOnly cookie set by POST /api/access; this component never
 * sees the video URL list. The server always renders the locked state; after
 * mount GET /api/access says whether this browser is already unlocked, and
 * each chosen language fetches its single source from GET /api/video.
 * localStorage only remembers the reader's explicit language choice; without
 * one, the browser language is preselected (not saved, not focused).
 *
 * Until that answer arrives, a layout-only hint (set before first paint by
 * VideoAccess's inline script as data-access-hint on the card) swaps the
 * form for a "checking" stand-in with the unlocked geometry, so a returning
 * reader's restored state doesn't jump.
 */
export function AccessFlow({ header }: AccessFlowProps) {
  const uid = React.useId();
  const ids = {
    input: `${uid}-code`,
    inputHelper: `${uid}-code-helper`,
    inputError: `${uid}-code-error`,
    select: `${uid}-language`,
    selectHelper: `${uid}-language-helper`,
  };

  const inputRef = React.useRef<HTMLInputElement>(null);
  const selectRef = React.useRef<HTMLButtonElement>(null);
  const unlockedRef = React.useRef(false);
  const sessionKnownRef = React.useRef(false);
  const pendingFocus = React.useRef<"select" | "input" | null>(null);
  const codeRequestRef = React.useRef<AbortController | null>(null);
  const videoRequestRef = React.useRef<AbortController | null>(null);
  const revokeRef = React.useRef<Promise<void> | null>(null);

  const [sessionKnown, setSessionKnown] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);
  const [language, setLanguage] = React.useState<VideoLanguageCode>();
  const [video, setVideo] = React.useState<VideoState>({ status: "idle" });
  const [code, setCode] = React.useState("");
  const [acceptedCode, setAcceptedCode] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<AccessErrorKind | null>(null);
  const [errorKey, setErrorKey] = React.useState(0);
  const [announcement, setAnnouncement] = React.useState("");

  React.useEffect(() => {
    unlockedRef.current = unlocked;
    // Move focus once the DOM reflects the new state (the select is enabled, the field is back).
    if (unlocked && pendingFocus.current === "select") selectRef.current?.focus();
    if (!unlocked && pendingFocus.current === "input") inputRef.current?.focus();
    pendingFocus.current = null;
  }, [unlocked]);

  const showError = React.useCallback((kind: AccessErrorKind) => {
    setError(kind);
    setErrorKey((key) => key + 1);
    inputRef.current?.focus();
  }, []);

  /** The cookie is gone or expired: back to the code step, language preference kept. */
  const relock = React.useCallback(() => {
    videoRequestRef.current?.abort();
    videoRequestRef.current = null;
    setUnlocked(false);
    setLanguage(undefined);
    setVideo({ status: "idle" });
    setAcceptedCode(null);
    setAnnouncement("");
    pendingFocus.current = "input";
    setError("expired");
    setErrorKey((key) => key + 1);
  }, []);

  const loadVideo = React.useCallback(
    async (next: VideoLanguageCode, announce: boolean) => {
      videoRequestRef.current?.abort();
      const controller = new AbortController();
      videoRequestRef.current = controller;
      setVideo({ status: "loading" });

      try {
        const response = await fetch(
          `/api/video?lang=${encodeURIComponent(next)}`,
          { cache: "no-store", signal: controller.signal },
        );
        const result = (await response.json().catch(() => null)) as VideoResult | null;
        if (videoRequestRef.current !== controller) return;
        videoRequestRef.current = null;

        if (response.status === 401) {
          relock();
          return;
        }
        if (!response.ok || !result?.ok) throw new Error("video_unavailable");

        setVideo({ status: "ready", source: result.source });
        // With a real file the select's own value readout and the player in the tab order suffice.
        if (announce && !result.source) {
          setAnnouncement(
            sentences(
              content.access.stage.placeholderTitle(languageLabel(next)),
              content.access.stage.placeholderNote,
            ),
          );
        }
      } catch {
        // Aborted (superseded, reset, unmount) requests are no longer current: drop them.
        if (videoRequestRef.current !== controller) return;
        videoRequestRef.current = null;
        setVideo({ status: "error" });
        if (announce) setAnnouncement(ERROR_MESSAGES.server);
      }
    },
    [relock],
  );

  /**
   * Once unlocked: the saved explicit choice, else the browser language
   * (default effect). A browser preselection is neither persisted nor
   * focused; it returns its announcement so the caller can combine it.
   */
  const applyInitialLanguage = React.useCallback((): string | undefined => {
    const saved = readLanguagePreference();
    const detected = saved ? undefined : detectBrowserLanguage();
    const pick = saved ?? detected;
    if (pick) {
      setLanguage(pick);
      void loadVideo(pick, false);
    }
    return detected
      ? content.access.language.preselected(languageLabel(detected))
      : undefined;
  }, [loadVideo]);

  // Mount: ask the server whether this browser is already unlocked.
  React.useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const response = await fetch("/api/access", {
          cache: "no-store",
          signal: controller.signal,
        });
        const status = (await response.json()) as AccessStatus;
        // A code accepted while this was in flight already unlocked the flow.
        if (status.unlocked === true && !unlockedRef.current) {
          unlockedRef.current = true;
          setUnlocked(true);
          const preselected = applyInitialLanguage();
          if (preselected) setAnnouncement(preselected);
        }
      } catch {
        // Offline or aborted: stay locked; the code form still works.
      } finally {
        if (!controller.signal.aborted) {
          sessionKnownRef.current = true;
          setSessionKnown(true);
        }
      }
    })();
    return () => controller.abort();
  }, [applyInitialLanguage]);

  // Deep link: focus the field after the scroll to #access settles (only while locked).
  React.useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const focusField = (attempt = 0) => {
      // Wait briefly for the session check, so an unlocked reader's field isn't focused and then removed.
      if (!sessionKnownRef.current && attempt < 10) {
        timer = window.setTimeout(() => focusField(attempt + 1), 100);
        return;
      }
      if (!unlockedRef.current) inputRef.current?.focus({ preventScroll: true });
    };

    const focusFieldSoon = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(
        () => focusField(),
        reduceMotion.matches ? 0 : SCROLL_SETTLE_MS,
      );
    };

    const onHashChange = () => {
      if (window.location.hash === ACCESS_HASH) focusFieldSoon();
    };

    // Clicking a link to #access while the hash is already #access fires no
    // hashchange (and client-side routers may not fire one at all).
    const onClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link =
        event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (
        link instanceof HTMLAnchorElement &&
        link.hash === ACCESS_HASH &&
        link.origin === window.location.origin &&
        link.pathname === window.location.pathname
      ) {
        focusFieldSoon();
      }
    };

    if (window.location.hash === ACCESS_HASH) focusFieldSoon();
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Unmount: drop in-flight requests.
  React.useEffect(
    () => () => {
      codeRequestRef.current?.abort();
      codeRequestRef.current = null;
      videoRequestRef.current?.abort();
      videoRequestRef.current = null;
    },
    [],
  );

  const handleCodeChange = (next: string) => {
    setCode(next);
    if (error) setError(null);
  };

  const handleSubmit = async () => {
    if (pending) return;

    const formatted = formatAccessCode(code);
    if (formatted !== code) setCode(formatted);
    if (!isCompleteAccessCode(formatted)) {
      showError("format");
      return;
    }

    codeRequestRef.current?.abort();
    const controller = new AbortController();
    codeRequestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    setPending(true);
    setError(null);

    let outcome: "accepted" | AccessErrorKind;
    try {
      // A "Use a different code" sign-out must land before the new sign-in.
      await revokeRef.current;
      const body: AccessRequest = { code: formatted };
      const response = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
        signal: controller.signal,
      });
      const result = (await response.json().catch(() => null)) as AccessResult | null;

      if (response.ok && result?.ok === true) outcome = "accepted";
      else if (response.status === 401) outcome = "not_recognised";
      else if (response.status === 400) outcome = "format";
      else if (response.status === 429) outcome = "too_many";
      else if (response.status === 503) outcome = "unavailable";
      // 413 and network errors share the generic message.
      else outcome = "server";
    } catch {
      outcome = "server";
    } finally {
      window.clearTimeout(timeout);
    }

    // Unmounted or superseded while waiting: drop this response.
    if (codeRequestRef.current !== controller) return;
    codeRequestRef.current = null;
    setPending(false);

    if (outcome !== "accepted") {
      showError(outcome);
      return;
    }

    pendingFocus.current = "select";
    setAcceptedCode(formatted);
    setCode("");
    setUnlocked(true);
    const preselected = applyInitialLanguage();
    setAnnouncement(
      preselected
        ? sentences(content.access.code.accepted, preselected)
        : content.access.code.announceAccepted,
    );
  };

  const handleLanguageChange = (next: VideoLanguageCode) => {
    setLanguage(next);
    writeLanguagePreference(next);
    void loadVideo(next, true);
  };

  const handleRetry = () => {
    if (language) void loadVideo(language, true);
  };

  const handleReset = () => {
    videoRequestRef.current?.abort();
    videoRequestRef.current = null;
    revokeRef.current = fetch("/api/access", {
      method: "DELETE",
      cache: "no-store",
    }).then(
      () => undefined,
      () => undefined,
    );
    writeLanguagePreference(null);
    pendingFocus.current = "input";
    setError(null);
    setCode("");
    setAcceptedCode(null);
    setLanguage(undefined);
    setVideo({ status: "idle" });
    setUnlocked(false);
    setAnnouncement("");
  };

  const activeStep: AccessStep = !unlocked ? 1 : !language ? 2 : 3;
  const stage: StageState = !unlocked
    ? "locked"
    : !language
      ? "choose"
      : video.status === "ready"
        ? video.source
          ? "video"
          : "preparing"
        : video.status === "error"
          ? "error"
          : "loading";
  const languageEntry = language
    ? VIDEO_LANGUAGES.find((entry) => entry.code === language)
    : undefined;

  return (
    <>
      <div className="grid gap-8 xl:grid-cols-12">
        <div className="xl:col-span-6">{header}</div>
        <div className="xl:col-span-6 xl:self-end">
          <AccessStepper activeStep={activeStep} />
        </div>
      </div>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {unlocked ? (
            <CodeAccepted
              status="accepted"
              code={acceptedCode}
              celebrate={acceptedCode !== null}
              onReset={handleReset}
            />
          ) : (
            <>
              {!sessionKnown && (
                <div className="hidden group-data-[access-hint=unlocked]/access:block">
                  <CodeAccepted status="checking" />
                </div>
              )}
              <div
                className={cn(
                  !sessionKnown &&
                    "group-data-[access-hint=unlocked]/access:hidden",
                )}
              >
                <CodeForm
                  inputId={ids.input}
                  helperId={ids.inputHelper}
                  errorId={ids.inputError}
                  inputRef={inputRef}
                  code={code}
                  onCodeChange={handleCodeChange}
                  pending={pending}
                  error={error}
                  errorKey={errorKey}
                  onSubmit={handleSubmit}
                />
              </div>
            </>
          )}
        </div>
        <div className="lg:col-span-5">
          <LanguageSelect
            triggerId={ids.select}
            helperId={ids.selectHelper}
            triggerRef={selectRef}
            disabled={!unlocked}
            value={language}
            onValueChange={handleLanguageChange}
            followHint={!sessionKnown}
          />
        </div>
      </div>

      {/* On phones the panel itself runs edge to edge, so the stage keeps the full column width. */}
      <div className="mt-8">
        <PlayerStage
          stage={stage}
          language={languageEntry}
          source={video.status === "ready" ? video.source : null}
          errorMessage={ERROR_MESSAGES.server}
          onRetry={handleRetry}
        />
      </div>

      <p className="mt-4 text-caption text-ink-muted">
        <RichText text={content.access.returnNote} />
      </p>

      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
