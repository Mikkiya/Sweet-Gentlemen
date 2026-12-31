"use client";

import { useEffect, useRef, useState } from "react";
import { surprise } from "@/content/surprise";
import { startCocoa, type Cocoa } from "./cocoa";
import styles from "./SurpriseDome.module.css";

type Stage = "covered" | "lifted" | "leaving";

/**
 * Tap the dome and it lifts off a note; tap the button and cocoa covers the screen. That
 * brown is the one the home page opens on (LogoIntro), so the website seems to appear
 * from under the cocoa.
 */
export function SurpriseDome() {
  const [stage, setStage] = useState<Stage>("covered");
  const canvas = useRef<HTMLCanvasElement>(null);
  const cocoa = useRef<Cocoa | null>(null);
  const seeIt = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    cocoa.current = startCocoa(canvas.current);
    // Coming back with the browser's back button starts the surprise again
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) location.reload();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      cocoa.current?.stop();
    };
  }, []);

  // Keyboard users carry on from the button, once it has faded in (see the CSS module)
  useEffect(() => {
    if (stage !== "lifted") return;
    const timer = setTimeout(() => seeIt.current?.focus({ preventScroll: true }), 3400);
    return () => clearTimeout(timer);
  }, [stage]);

  const lift = () => {
    if (stage !== "covered") return;
    setStage("lifted");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) cocoa.current?.drift();
  };

  const open = () => {
    if (stage !== "lifted") return;
    setStage("leaving");
    const go = () => {
      try {
        sessionStorage.removeItem("intro-seen"); // so the logo opening always plays
      } catch {
        // Storage is off: the home page simply shows without its opening
      }
      // A full page load, because the opening only plays on one
      location.assign("/");
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !cocoa.current) go();
    else cocoa.current.cover(go);
  };

  const lifted = stage !== "covered";

  return (
    <main id="main" className={styles.stage} data-stage={stage}>
      <div className={styles.glow} aria-hidden="true" />

      <h1 className={styles.heading}>
        <span className="eyebrow">{surprise.intro}</span>
        <span className={styles.name}>
          For <em>{surprise.name}</em>
        </span>
      </h1>

      <div className={styles.table}>
        <div className={styles.note} aria-live="polite">
          {lifted && surprise.note.map((line) => <p key={line}>{line}</p>)}
        </div>
        <Plate />
        <button
          type="button"
          className={styles.dome}
          onClick={lift}
          disabled={lifted}
          aria-label="Lift the dome"
        >
          <Dome />
        </button>
      </div>

      <div className={styles.foot}>
        <span className={`eyebrow ${styles.hint}`} aria-hidden="true">
          {surprise.hint}
        </span>
        <button
          ref={seeIt}
          type="button"
          className={`label ${styles.button}`}
          onClick={open}
          tabIndex={lifted ? 0 : -1}
          aria-hidden={!lifted}
        >
          {surprise.button}
        </button>
      </div>

      <canvas ref={canvas} className={styles.cocoa} aria-hidden="true" />
    </main>
  );
}

function Dome() {
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <defs>
        <linearGradient id="dome-silver" x1="0" x2="1">
          <stop offset="0" stopColor="#4b3c33" />
          <stop offset=".1" stopColor="#a89a8f" />
          <stop offset=".24" stopColor="#f7f1ea" />
          <stop offset=".4" stopColor="#c3b6ab" />
          <stop offset=".62" stopColor="#8b7b6f" />
          <stop offset=".8" stopColor="#d9cec4" />
          <stop offset=".92" stopColor="#8a7a6e" />
          <stop offset="1" stopColor="#3f3129" />
        </linearGradient>
        <linearGradient id="dome-shade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
          <stop offset=".72" stopColor="#24140a" stopOpacity=".12" />
          <stop offset="1" stopColor="#24140a" stopOpacity=".62" />
        </linearGradient>
        <radialGradient id="dome-knob" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fffaf4" />
          <stop offset=".45" stopColor="#b8aa9e" />
          <stop offset="1" stopColor="#4b3c33" />
        </radialGradient>
        <filter id="dome-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id="dome-clip">
          <path d="M42 238C42 118 112 58 200 58s158 60 158 180Z" />
        </clipPath>
      </defs>
      <path d="M190 40h20l5 20h-30Z" fill="url(#dome-silver)" />
      <circle cx="200" cy="28" r="17" fill="url(#dome-knob)" />
      <g clipPath="url(#dome-clip)">
        <path d="M0 0h400v260H0Z" fill="url(#dome-silver)" />
        <path d="M0 0h400v260H0Z" fill="url(#dome-shade)" />
        <path
          d="M84 214C84 148 110 104 158 82c-28 34-42 78-42 132Z"
          fill="#fff"
          opacity=".75"
          filter="url(#dome-soft)"
        />
        <path
          d="M326 206c-2-46-16-80-42-104"
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".5"
          filter="url(#dome-soft)"
        />
        <rect className={styles.glint} x="-90" y="0" width="46" height="260" fill="#fff" />
      </g>
      <rect x="32" y="232" width="336" height="13" rx="6.5" fill="url(#dome-silver)" />
      <rect x="40" y="233.5" width="320" height="2" rx="1" fill="#fff" opacity=".55" />
    </svg>
  );
}

function Plate() {
  return (
    <svg viewBox="0 0 400 44" className={styles.plate} aria-hidden="true">
      <defs>
        <linearGradient id="plate-top" x1="0" x2="1">
          <stop offset="0" stopColor="#8f8075" />
          <stop offset=".3" stopColor="#fbf6f0" />
          <stop offset=".6" stopColor="#d5c9be" />
          <stop offset="1" stopColor="#7c6c61" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="34" rx="170" ry="9" fill="#0c0502" opacity=".55" />
      <ellipse cx="200" cy="22" rx="198" ry="15" fill="#54453b" />
      <ellipse cx="200" cy="18" rx="198" ry="15" fill="url(#plate-top)" />
      <ellipse cx="200" cy="17" rx="160" ry="10" fill="#24140a" opacity=".16" />
    </svg>
  );
}
