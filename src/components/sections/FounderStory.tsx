import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { founderStory } from "@/content/team";

export function FounderStory() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-6">
        <ImagePlaceholder
          ratio="4/5"
          label="Portrait of the Sweet Gentlemen founders beside the cart"
          className="w-full"
        />
      </div>
      <div className="flex flex-col gap-6 lg:col-span-6">
        <span className="label text-cocoa">{founderStory.eyebrow}</span>
        <h2 className="text-[length:var(--text-h2)] leading-[1.12]">{founderStory.heading}</h2>
        {founderStory.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <span className="text-cocoa mt-2 font-[family-name:var(--font-display)] text-[26px] leading-none italic">
          {founderStory.signature}
        </span>
      </div>
    </div>
  );
}
