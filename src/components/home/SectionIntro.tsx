import type { ReactNode } from "react";

/** Centred eyebrow, heading and optional lead, shared by the home sections. */
export function SectionIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto mb-10 flex max-w-[560px] flex-col items-center gap-3 text-center lg:mb-14">
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
      </p>
      <h2 className="text-[length:var(--text-h2)] leading-[1.15]">{title}</h2>
      {children && <p className="text-[length:var(--text-lead)]">{children}</p>}
    </div>
  );
}
