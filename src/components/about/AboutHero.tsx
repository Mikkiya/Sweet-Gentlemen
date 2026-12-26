/** Short brown opening band, matching the menu page. */
export function AboutHero() {
  return (
    <div className="bg-plum flex flex-col items-center gap-4 px-5 pt-28 pb-12 text-center text-white lg:pt-36 lg:pb-16">
      <p className="eyebrow">Our story</p>
      <h1 className="max-w-[16ch] text-[length:var(--text-display-lg)] leading-[1.1]">
        The <em>gentlemen</em> behind the desserts
      </h1>
      <p className="max-w-[44ch] text-[length:var(--text-lead)]">
        Refined presentation, handcrafted desserts and warm service, created for every kind of
        celebration.
      </p>
    </div>
  );
}
