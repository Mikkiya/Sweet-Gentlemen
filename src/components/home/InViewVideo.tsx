"use client";

import { useEffect, useRef, useState } from "react";
import { LoopingVideo } from "./LoopingVideo";

/** A looping video that fills its frame and only plays while on screen. */
export function InViewVideo({ src, fill = "object-cover" }: { src: string; fill?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      <LoopingVideo src={src} playing={visible} fill={fill} />
    </div>
  );
}
