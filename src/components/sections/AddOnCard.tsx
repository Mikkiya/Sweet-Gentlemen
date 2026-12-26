export function AddOnGrid({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex flex-col gap-3 rounded-xl border border-[var(--color-line)] p-7"
        >
          <h3 className="text-[19px] text-[length:var(--text-h3)]">{item.title}</h3>
          <p className="text-cocoa text-[15px]">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
