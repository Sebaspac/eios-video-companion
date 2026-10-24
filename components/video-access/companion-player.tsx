"use client";

import {
  VideoPlayer,
  VideoPlayerControls,
  VideoPlayerFullscreen,
  VideoPlayerPlay,
  VideoPlayerSeek,
  VideoPlayerTime,
  VideoPlayerVideo,
  VideoPlayerVolume,
} from "@/components/ui/video-player";
import type { VideoLanguage } from "@/lib/site";
import type { VideoSource } from "@/lib/video-sources";

type CompanionPlayerProps = {
  language: VideoLanguage;
  source: VideoSource;
};

/**
 * The 21st.dev player with the controls the page needs. Loaded lazily by
 * PlayerStage only once a real file exists, and keyed per language so
 * switching language loads the new file.
 */
export function CompanionPlayer({ language, source }: CompanionPlayerProps) {
  return (
    <VideoPlayer
      key={language.code}
      role="group"
      aria-label={`Companion video, ${language.label}`}
      className="size-full"
    >
      <VideoPlayerVideo src={source.src} poster={source.poster}>
        {source.captions && (
          <track
            kind="captions"
            src={source.captions}
            srcLang={language.code}
            label={language.label}
            default
          />
        )}
      </VideoPlayerVideo>
      <VideoPlayerControls>
        <VideoPlayerPlay />
        <VideoPlayerTime mode="elapsed" />
        <VideoPlayerSeek />
        <VideoPlayerTime mode="remaining" className="max-sm:hidden" />
        <VideoPlayerVolume />
        <VideoPlayerFullscreen />
      </VideoPlayerControls>
    </VideoPlayer>
  );
}
