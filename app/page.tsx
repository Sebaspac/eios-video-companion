import { AboutEios } from "@/components/sections/about-eios";
import { BookVideo } from "@/components/sections/book-video";
import { ExploreFurther } from "@/components/sections/explore-further";
import { Faq } from "@/components/sections/faq";
import { Founder } from "@/components/sections/founder";
import { Hero } from "@/components/sections/hero";
import { VideoAccess } from "@/components/sections/video-access";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteHeader } from "@/components/site-header";

/**
 * Page logic per briefing V4:
 * Header → Hero → What is EioS? → Meet Michael → About the book & video
 * → Video access / language selection → FAQ (added for conversion + search)
 * → Further information → Footer
 */
export default function Page() {
  return (
    <>
      <JsonLd />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <AboutEios />
        <Founder />
        <BookVideo />
        <VideoAccess />
        <Faq />
        <ExploreFurther />
      </main>
      <SiteFooter />
    </>
  );
}
