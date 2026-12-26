"use client";

import { useState } from "react";
import { testimonials } from "@/content/testimonials";

export function Testimonial() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  if (!current) return null;

  return (
    <div className="flex flex-col items-center gap-5 text-center lg:gap-6">
      <span
        aria-hidden="true"
        className="text-cocoa h-7 font-[family-name:var(--font-display)] text-[56px] leading-[0.7] italic"
      >
        &ldquo;
      </span>
      <blockquote className="max-w-[1000px] text-[length:var(--text-quote)] leading-[1.3] italic">
        {current.quote}
      </blockquote>
      <div className="eyebrow flex items-center gap-5">
        <span className="bg-plum h-px w-10" aria-hidden="true" />
        {current.attribution.toUpperCase()} · {current.context}
        <span className="bg-plum h-px w-10" aria-hidden="true" />
      </div>
      {testimonials.length > 1 && (
        <div className="flex gap-2.5" role="tablist" aria-label="Testimonials">
          {testimonials.map((t, i) => (
            <button
              key={t.attribution}
              role="tab"
              aria-selected={i === index}
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`border-plum h-2 w-2 rounded-full border ${i === index ? "bg-plum" : ""}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
