import Image from "next/image";
import { feedback, type Feedback } from "@/content/feedback";
import { FeedbackCarousel } from "./FeedbackCarousel";
import { SectionIntro } from "./SectionIntro";

export function HomeFeedback() {
  return (
    <section
      id="feedback"
      className="border-t border-[var(--color-line)] bg-white px-5 py-16 sm:px-8 lg:py-28"
    >
      <SectionIntro
        eyebrow="Kind words"
        title={
          <>
            From our <em>guests</em>
          </>
        }
      />
      <FeedbackCarousel labels={feedback.map((_, index) => `Guest feedback ${index + 1}`)}>
        {feedback.map((item) => (
          <FeedbackCard key={item.photo.src} item={item} />
        ))}
      </FeedbackCarousel>
    </section>
  );
}

/** The event photo with the guest's words: below it on phones, beside it on wider screens. */
function FeedbackCard({ item }: { item: Feedback }) {
  return (
    <figure className="flex h-full flex-col md:flex-row">
      <div className="relative aspect-[4/5] shrink-0 md:w-1/2">
        <Image
          src={item.photo}
          alt={item.alt}
          fill
          sizes="(min-width: 768px) 360px, 80vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center md:px-10">
        <blockquote>
          <p className="text-plum text-center text-[22px] leading-snug italic lg:text-2xl">
            {item.quote ? `“${item.quote}”` : "The guest’s own words will go here."}
          </p>
        </blockquote>
        <figcaption className="mt-6">
          <span className="block font-[family-name:var(--font-display)] text-lg">
            {item.name ?? "Guest name"}
          </span>
          <span className="micro text-cocoa mt-1 block">{item.event ?? "Event and place"}</span>
        </figcaption>
      </div>
    </figure>
  );
}
