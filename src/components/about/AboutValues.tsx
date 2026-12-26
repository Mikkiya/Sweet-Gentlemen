import { SectionIntro } from "@/components/home/SectionIntro";
import { values } from "@/content/team";

export function AboutValues() {
  return (
    <section className="bg-plum px-5 py-16 text-white sm:px-8 lg:py-28">
      <SectionIntro
        eyebrow="What we stand for"
        title={
          <>
            Made with <em>care</em>, served with charm
          </>
        }
      />
      <ul className="mx-auto grid max-w-[1040px] gap-x-10 md:grid-cols-3">
        {values.map((value) => (
          <li
            key={value.title}
            className="border-t border-[var(--color-line-dark)] py-7 text-center"
          >
            <h3 className="text-[length:var(--text-h3)] leading-tight">{value.title}</h3>
            <p className="mx-auto mt-2 max-w-[34ch] opacity-85">{value.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
