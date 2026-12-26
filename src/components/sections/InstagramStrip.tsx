import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

const captions = [
  "Cup held to camera",
  "Cart at golden hour",
  "Ladyfingers in espresso",
  "Guests sharing a cup",
  "Cocoa dusting, macro",
  "The team at the cart",
];

export function InstagramStrip() {
  return (
    <div className="flex flex-col items-center gap-8 pt-6 sm:pt-0">
      <Eyebrow>{site.instagramHandle.toUpperCase()}</Eyebrow>
      <div className="grid w-full grid-cols-3 gap-1">
        {captions.map((caption) => (
          <ImagePlaceholder key={caption} ratio="1/1" label={caption} className="rounded-none" />
        ))}
      </div>
    </div>
  );
}
