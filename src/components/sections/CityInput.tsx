"use client";

import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from "react";
import { clsx } from "clsx";
import { cities } from "@/content/cities";

const MAX_SUGGESTIONS = 6;

/** Splits "Garden Hall, Kan" into the part to keep and the part being looked up. */
function splitAtCity(value: string) {
  const start = value.lastIndexOf(",") + 1;
  return { before: value.slice(0, start), query: value.slice(start).trim().toLowerCase() };
}

function suggestCities(value: string) {
  const { query } = splitAtCity(value);
  if (!query) return [];
  const startsWith = cities.filter((city) => city.toLowerCase().startsWith(query));
  // Also finds "Kotte" in "Sri Jayawardenepura Kotte"
  const laterWord = cities.filter((city) => city.toLowerCase().includes(` ${query}`));
  return [...new Set([...startsWith, ...laterWord])].slice(0, MAX_SUGGESTIONS);
}

/** A text box that suggests Sri Lankan cities. Anything else can still be typed. */
export function CityInput({
  id,
  ...props
}: Omit<ComponentProps<"input">, "id" | "value" | "defaultValue"> & { id: string }) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const suggestions = open ? suggestCities(value) : [];
  const expanded = suggestions.length > 0;
  const listId = `${id}-suggestions`;
  const list = useRef<HTMLDivElement>(null);

  // Near the bottom of the screen the list would open out of sight
  useEffect(() => {
    if (expanded) list.current?.scrollIntoView({ block: "nearest" });
  }, [expanded, suggestions.length]);

  const close = () => {
    setOpen(false);
    setActive(-1);
  };

  const choose = (city: string) => {
    const { before } = splitAtCity(value);
    setValue(before ? `${before} ${city}` : city);
    close();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!expanded) return;
    const chosen = suggestions[active];
    if (event.key === "ArrowDown") {
      setActive((active + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      setActive(active <= 0 ? suggestions.length - 1 : active - 1);
    } else if (event.key === "Enter" && chosen) {
      choose(chosen);
    } else if (event.key === "Escape") {
      close();
    } else {
      return;
    }
    event.preventDefault();
  };

  return (
    <div className="relative">
      <input
        {...props}
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        aria-activedescendant={expanded && active >= 0 ? `${listId}-${active}` : undefined}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={onKeyDown}
        onBlur={close}
      />
      {expanded && (
        <div
          ref={list}
          id={listId}
          role="listbox"
          aria-label="Suggested cities"
          className="text-plum absolute inset-x-0 top-full z-10 mt-1 scroll-mb-4 overflow-hidden rounded-md border border-[var(--color-line)] bg-white py-1 shadow-lg"
          // Keeps the text box focused, so the list stays open until the tap lands
          onMouseDown={(event) => event.preventDefault()}
        >
          {suggestions.map((city, index) => (
            <div
              key={city}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              onClick={() => choose(city)}
              className={clsx(
                "hover:bg-blush cursor-pointer px-4 py-2.5 text-[16px]",
                index === active && "bg-rose-200",
              )}
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
