"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

/**
 * A silent loop laid over its own still photo. The photo shows until the video is
 * running, and stays if it can't play or the visitor prefers reduced motion. The video's
 * edges fade into the photo, as its colours never match to the last shade.
 */
export function LoopingVideo({
  src,
  playing,
  inset = "inset-0",
  fill,
  stage,
  stageWidth,
  className,
}: {
  src: string;
  playing: boolean;
  /** Matches any room left around the photo, so the two line up */
  inset?: string;
  /** How the photo fills the frame, when it does; the video is then cropped to match */
  fill?: string;
  /**
   * The frame colour, for a video that begins with the scene unfinished and has space
   * around the photo. It hides the photo once running and plays from the start each time.
   */
  stage?: string;
  /** With `stage`: the width that keeps the video at the photo's own scale */
  stageWidth?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    // Hidden at this screen size: another version is showing
    if (!video || !video.offsetParent) return;
    if (playing && stage) video.currentTime = 0;
    if (playing && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.play().catch(() => {}); // e.g. low power mode: the photo stays
    } else {
      video.pause();
    }
  }, [playing, stage]);

  return (
    <>
      {stage && (
        <div
          className={clsx(
            "absolute inset-0 transition-opacity duration-500",
            stage,
            className,
            !started && "opacity-0",
          )}
        />
      )}
      <div className={clsx("absolute", inset, stage && "[container-type:size]", className)}>
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setStarted(true)}
          className={clsx(
            "absolute transition-opacity duration-500",
            !stage && "inset-0",
            fill && ["h-full w-full", fill],
            stage && ["soft-edges top-1/2 left-1/2 max-w-none -translate-1/2", stageWidth],
            !fill && !stage && "soft-edges m-auto max-h-full max-w-full",
            !started && "opacity-0",
          )}
        />
      </div>
    </>
  );
}
