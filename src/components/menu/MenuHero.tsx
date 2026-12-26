import type { ReactNode } from "react";

/** Short brown opening band, so the clear header sits on a dark ground. */
export function MenuHero({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="bg-plum flex flex-col items-center gap-4 px-5 pt-28 pb-8 text-center text-white lg:pt-36 lg:pb-10">
      <h1 className="text-[length:var(--text-display-lg)] leading-[1.1]">{title}</h1>
      {children}
    </div>
  );
}
