import Image from "next/image";
import { clsx } from "clsx";
import { feedback, type Feedback } from "@/content/feedback";
import { Reveal } from "@/components/ui/Reveal";
import background from "../../../public/images/home/feedback-background.jpg";
import { SectionIntro } from "./SectionIntro";

/** Guest reviews on see-through cards, stepping left and right down a softened photo. */
export function HomeFeedback() {
  return (
    <section
      id="feedback"
      className="bg-plum relative isolate overflow-hidden px-5 py-20 text-white sm:px-8 lg:py-28"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {/* Slightly oversized, so the blur doesn't fade out at the section's edges */}
        <Image
          src={background}
          alt=""
          fill
          sizes="(min-width: 768px) 100vw, 160vw"
          className="scale-105 object-cover object-[50%_48%] blur-[3px]"
        />
        <div className="bg-plum/55 absolute inset-0" />
        <div className="from-plum/70 absolute inset-x-0 top-0 h-80 bg-gradient-to-b to-transparent" />
      </div>

      <SectionIntro
        animated
        eyebrow="Reviews"
        title={
          <>
            What our clients are <em>saying</em>
          </>
        }
      />
      <ul className="mx-auto flex max-w-[920px] flex-col gap-14 pt-8 lg:gap-16">
        {feedback.map((item, index) => (
          <Reveal
            as="li"
            variant="side"
            key={item.photo.src}
            className={clsx("w-[88%] max-w-[540px]", index % 2 === 1 && "from-right self-end")}
          >
            <FeedbackCard item={item} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** The guest's words, with a round photo rising out of the top of the card. */
function FeedbackCard({ item }: { item: Feedback }) {
  const isSample = !item.quote;
  const rating = item.rating ?? (isSample ? 5 : undefined);
  return (
    <figure className="bg-plum/75 rounded-3xl px-5 pb-7 backdrop-blur-md sm:px-8 sm:pb-9">
      <figcaption className="flex items-start gap-4 sm:gap-5">
        <div className="relative -mt-8 size-24 shrink-0 overflow-hidden rounded-full sm:size-28">
          <Image src={item.photo} alt={item.alt} fill sizes="224px" className="object-cover" />
        </div>
        <div className="min-w-0 pt-4 sm:pt-5">
          <span className="block font-[family-name:var(--font-display)] text-xl leading-tight sm:text-2xl">
            {item.name ?? "Guest name"}
          </span>
          {rating && (
            <span
              role="img"
              aria-label={`${rating} out of 5 stars`}
              className="mt-1 block text-lg leading-none tracking-wider text-[#f2b750]"
            >
              {Array.from({ length: rating }, (_, index) => (
                <span
                  key={index}
                  className="star inline-block"
                  style={{ "--i": index } as React.CSSProperties}
                >
                  ★
                </span>
              ))}
            </span>
          )}
        </div>
      </figcaption>
      <blockquote className="mt-5">
        <p className="text-lg leading-snug sm:text-xl">
          {item.quote ?? "The guest’s own words will go here."}
        </p>
      </blockquote>
      <p className="micro mt-4 opacity-85">{item.event ?? "Event and place"}</p>
    </figure>
  );
}
