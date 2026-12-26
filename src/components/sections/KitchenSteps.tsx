import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    numeral: "01",
    title: "Preparing the mascarpone",
    imageAlt: "Whisking mascarpone & yolks in a copper bowl",
    offset: "lg:mt-0",
  },
  {
    numeral: "02",
    title: "Dipping the savoiardi",
    imageAlt: "Ladyfinger dipped in espresso, macro",
    offset: "lg:mt-24",
  },
  {
    numeral: "03",
    title: "Dusting the cocoa",
    imageAlt: "Cocoa falling through a sieve, backlit",
    offset: "lg:mt-8",
  },
];

export function KitchenSteps() {
  return (
    <div>
      <SectionHeader
        align="split"
        eyebrow="Behind the scenes"
        heading={
          <>
            In the <em>kitchen</em>
          </>
        }
        lead="Three steps we will never rush, no matter how many guests are waiting."
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {steps.map((step) => (
          <div key={step.numeral} className={`flex flex-col gap-[18px] ${step.offset}`}>
            <ImagePlaceholder ratio="4/5" label={step.imageAlt} tone="dark" />
            <span className="text-blush font-[family-name:var(--font-display)] italic">
              {step.numeral}
            </span>
            <h3 className="text-[length:var(--text-h3)]">{step.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
