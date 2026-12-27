import { Reveal } from "./Reveal";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="column section-line pb-28 pt-32 lg:pt-[200px]">
      {/* Last thing on the page, so it can only get this far up the screen */}
      <Reveal edge="0px">
        <p className="text-xl tracking-[-1px]">
          Got something in mind?{" "}
          <a href={`mailto:${site.email}`} className="dash text-muted">let&apos;s talk</a>
        </p>
      </Reveal>
    </footer>
  );
}
