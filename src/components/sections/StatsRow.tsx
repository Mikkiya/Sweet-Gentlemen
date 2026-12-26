export function StatsRow({ milestones }: { milestones: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0">
      {milestones.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex flex-col items-center gap-[14px] text-center ${
            index === 1 ? "sm:border-x sm:border-[var(--color-line)]" : ""
          }`}
        >
          <span className="text-[length:var(--text-stat)]">{stat.value}</span>
          <span className="label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
