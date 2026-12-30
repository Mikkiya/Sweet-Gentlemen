import { Reveal } from "@/components/ui/Reveal";

const lines = ["Crafted with passion.", "Served with elegance."];
const wordsPerLine = 3;

/** The motto rises into place word by word, then two gold lines open out from the name. */
export function HomePromise() {
  return (
    <section className="text-plum bg-white px-5 py-20 text-center lg:py-32">
      <Reveal variant="motto">
        <p className="font-[family-name:var(--font-display)] text-[length:var(--text-display-md)] leading-[1.3] italic">
          {lines.map((line, lineIndex) => (
            <span key={line} className="block">
              {line.split(" ").map((word, index) => (
                <span key={word}>
                  <span className="motto-word">
                    <span
                      style={{ "--i": lineIndex * wordsPerLine + index } as React.CSSProperties}
                    >
                      {word}
                    </span>
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
        <p className="eyebrow mt-6 flex items-center justify-center gap-4">
          <span className="motto-line origin-right" aria-hidden="true" />
          <span className="motto-name">Sweet Gentlemen</span>
          <span className="motto-line origin-left" aria-hidden="true" />
        </p>
      </Reveal>
    </section>
  );
}
