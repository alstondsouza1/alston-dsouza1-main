"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { commands, destinations } from "./destinations";

const labels = {
  Search: "Jump to",
  Work: "Professional work",
  Explore: "Where to next?",
};
export default function Palette({ mode, dismiss }) {
  const ref = useRef(null);
  const [query, setQuery] = useState("");
  const matches = commands(mode, query);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      id="palette"
      aria-label={labels[mode]}
      ref={ref}
      onCancel={dismiss}
      onClick={(event) => {
        if (event.target === ref.current) {
          const { left, right, top, bottom } =
            ref.current.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          )
            dismiss();
        }
      }}
    >
      <div className="rail">
        {labels[mode]}
        <button aria-label="Close commands" onClick={dismiss}>
          ×
        </button>
      </div>
      {mode === "Search" && (
        <input
          type="search"
          placeholder="Find a place or app…"
          aria-label="Search commands"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") ref.current.querySelector(".row")?.click();
          }}
        />
      )}
      <div id="results">
        {matches.map((label) =>
          destinations[label] ? (
            <Link
              key={label}
              className="row"
              href={destinations[label]}
              prefetch={false}
              onClick={dismiss}
            >
              {label} ↗
            </Link>
          ) : (
            <button
              className="row"
              key={label}
              data-open={label}
              onClick={dismiss}
            >
              {label} →
            </button>
          )
        )}
        {mode === "Explore" && (
          <button className="row" data-surprise onClick={dismiss}>
            ⚄ Surprise me
          </button>
        )}
        {!matches.length && <p role="status">No match. Try “Golf”.</p>}
      </div>
    </dialog>
  );
}
