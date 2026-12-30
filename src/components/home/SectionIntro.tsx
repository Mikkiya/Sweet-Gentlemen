import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/** Centred eyebrow, heading and optional lead, shared by the home sections. */
export function SectionIntro({
  eyebrow,
  title,
  animated = false,
  children,
}: {
  eyebrow: string;
  /** Leave out where the page title already says it */
  title?: ReactNode;
  /** The heading rises into place as it scrolls into view; used on the home and About pages */
  animated?: boolean;
  children?: ReactNode;
}) {
  const className =
    "mx-auto mb-10 flex max-w-[560px] flex-col items-center gap-3 text-center lg:mb-14";
  const content = (
    <>
      <p className="eyebrow flex items-center gap-3">
        <span
          className="intro-rule h-px w-8 origin-right bg-current opacity-40"
          aria-hidden="true"
        />
        {eyebrow}
        <span
          className="intro-rule h-px w-8 origin-left bg-current opacity-40"
          aria-hidden="true"
        />
      </p>
      {title && <h2 className="text-[length:var(--text-h2)] leading-[1.15]">{title}</h2>}
      {children && <p className="text-[length:var(--text-lead)]">{children}</p>}
    </>
  );
  return animated ? (
    <Reveal variant="intro" className={className}>
      {content}
    </Reveal>
  ) : (
    <div className={className}>{content}</div>
  );
}
