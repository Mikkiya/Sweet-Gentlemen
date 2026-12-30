import { SectionIntro } from "@/components/home/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { values } from "@/content/team";

export function AboutValues() {
  return (
    <section className="bg-plum px-5 py-16 text-white sm:px-8 lg:py-28">
      <SectionIntro
        animated
        eyebrow="What we stand for"
        title={
          <>
            Made with <em>care</em>, served with charm
          </>
        }
      />
      <Reveal
        as="ul"
        variant="stagger"
        className="mx-auto grid max-w-[1040px] gap-x-10 text-center md:grid-cols-3"
      >
        {values.map((value) => (
          <li key={value.title} className="border-t border-[var(--color-line-dark)] py-7">
            <h3 className="text-[length:var(--text-h3)] leading-tight">{value.title}</h3>
            <p className="mx-auto mt-2 max-w-[34ch] opacity-85">{value.description}</p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
