import { PhotoSlot } from "@/components/home/PhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";

const steps = [
  { title: "Preparing the mascarpone", alt: "Whisking the mascarpone" },
  { title: "Dipping the savoiardi", alt: "A ladyfinger dipped in espresso" },
  { title: "Dusting the cocoa", alt: "Cocoa falling through a sieve" },
];

export function AboutKitchen() {
  return (
    <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <SectionIntro
        eyebrow="Behind the scenes"
        title={
          <>
            In the <em>kitchen</em>
          </>
        }
      >
        Three steps we will never rush, no matter how many guests are waiting.
      </SectionIntro>
      <ol className="mx-auto grid max-w-[1040px] gap-8 sm:grid-cols-3 sm:gap-6">
        {steps.map((step, index) => (
          <li key={step.title} className="text-center">
            <PhotoSlot alt={step.alt} className="aspect-[4/3] w-full sm:aspect-[4/5]" />
            <p className="text-cocoa mt-4 italic">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="text-[length:var(--text-h3)] leading-tight">{step.title}</h3>
          </li>
        ))}
      </ol>
    </section>
  );
}
