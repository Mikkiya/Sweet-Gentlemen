import type { ReactNode } from "react";

type Value = { icon: ReactNode; title: string; description: string };

export function ValueTrio({ values }: { values: Value[] }) {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
      {values.map((value, index) => (
        <div
          key={value.title}
          className={`flex flex-col items-center gap-5 px-0 text-center lg:px-12 ${
            index === 1 ? "lg:border-x lg:border-[var(--color-line)]" : ""
          }`}
        >
          {value.icon}
          <h3 className="text-[length:var(--text-h3)]">{value.title}</h3>
          <p className="text-cocoa">{value.description}</p>
        </div>
      ))}
    </div>
  );
}
