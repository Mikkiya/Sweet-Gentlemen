import type { CSSProperties } from "react";
import { introLogo } from "./intro-logo";

/*
 * Runs before the page is first painted, so nothing flashes. It marks <html> with
 * data-intro, which is what the styles in globals.css play from: "play", then "lift" once
 * the brown starts to rise. Without JavaScript, with reduced motion, on a link to part of
 * the page, or later in the same visit, the mark is never set and the hero simply shows.
 */
const start = `(function () {
  var root = document.documentElement;
  try {
    if (location.pathname !== "/" || location.hash || sessionStorage.getItem("intro-seen")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("intro-seen", "1");
  } catch (e) { return; }
  root.dataset.intro = "play";
  function lift() {
    if (root.dataset.intro !== "play") return;
    root.dataset.intro = "lift";
    dispatchEvent(new Event("intro-lift"));
    setTimeout(function () { delete root.dataset.intro; }, 2400);
  }
  document.addEventListener("animationstart", function (e) {
    if (e.animationName === "intro-lift") lift();
  });
  setTimeout(lift, 5500);
})();`;

/** Goes at the top of <body> in the layout, which stays put as visitors move between pages. */
export function LogoIntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: start }} />;
}

/** The logo writes itself on brown, then the brown lifts off the hero. Once per visit. */
export function LogoIntro() {
  return (
    <div
      className="intro"
      aria-hidden="true"
      style={{ "--logo": `url(${introLogo})` } as CSSProperties}
    >
      <div className="intro-logo">
        <span className="intro-sweet" />
        <span className="intro-gentlemen" />
      </div>
    </div>
  );
}
