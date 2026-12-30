"use client";

import { useState } from "react";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { ReelGrid } from "@/components/gallery/ReelGrid";
import { Button } from "@/components/ui/Button";

const views = ["Photos", "Videos"] as const;

/** Two buttons that switch the gallery between photos and videos. */
export function GalleryTabs() {
  const [view, setView] = useState<(typeof views)[number]>("Photos");

  return (
    <>
      <div
        role="group"
        aria-label="Choose what to view"
        className="mb-8 flex justify-center gap-3 lg:mb-12"
      >
        {views.map((name) => (
          <Button
            key={name}
            type="button"
            variant={name === view ? "solid" : "outline"}
            aria-pressed={name === view}
            onClick={() => setView(name)}
            className="min-w-32"
          >
            {name}
          </Button>
        ))}
      </div>
      {view === "Photos" ? <PhotoGrid /> : <ReelGrid />}
    </>
  );
}
