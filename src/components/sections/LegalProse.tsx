import type { ReactNode } from "react";

export function LegalProse({ children }: { children: ReactNode }) {
  return (
    <div className="prose-legal mx-auto flex max-w-[760px] flex-col gap-6 [&_h2]:mt-6 [&_h2]:text-[length:var(--text-h3)] [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-6">
      {children}
    </div>
  );
}
