"use client";
import { useState } from "react";
export default function Journey({ backdrop, chapters }) {
  const [index, setIndex] = useState(0);
  const [num, place, title, copy, url] = chapters[index];
  const t = [0, 0.2, 0.52, 0.71, 0.85, 1][index];
  return (
    <div
      className="film"
      style={{
        "--wipe": [0, 17, 63, 80, 93, 100][index] + "%",
        "--dash": 100 - 100 * t,
        "--position": `translate(${70 + 660 * t}px, ${175 - 520 * t * (1 - t)}px) rotate(${t * 70 + 1}deg)`,
      }}
    >
      <div className="vista">
        {backdrop}
        <div className="filmstrip">
          {chapters.map(([number, label], i) => (
            <button
              key={number}
              aria-label={number + " " + label}
              data-scene={i}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {number}
            </button>
          ))}
        </div>
      </div>
      <div className="story">
        <div className="narration" aria-live="polite" aria-atomic="true">
          <div className="eyebrow">
            {num} / {place}
          </div>
          <h3 key={title}>{title}</h3>
          <p>{copy}</p>
          <a href={url}>Read more ↗</a>
        </div>
        <div className="turn">
          <button
            aria-label="Previous chapter"
            onClick={() =>
              setIndex((index + chapters.length - 1) % chapters.length)
            }
          >
            ←
          </button>
          <button
            aria-label="Next chapter"
            onClick={() => setIndex((index + 1) % chapters.length)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
