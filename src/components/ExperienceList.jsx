"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPathwayFromSearch } from "@/lib/pathwayFilter";
import { sortExperiencesByEndDate } from "@/lib/experienceSort";

const filters = [
  ["all", "All"],
  ["engineering", "Engineering & AI"],
  ["operations", "Operations & Leadership"],
];

export default function ExperienceList({ experiences }) {
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    const syncFromHistory = () =>
      setFilter(getPathwayFromSearch(window.location.search));
    syncFromHistory();
    window.addEventListener("popstate", syncFromHistory);
    return () => window.removeEventListener("popstate", syncFromHistory);
  }, []);
  function selectFilter(value) {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("pathway");
    else url.searchParams.set("pathway", value);
    window.history.pushState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
  }
  const filtered =
    filter === "all"
      ? experiences
      : experiences.filter((item) => item.categories.includes(filter));
  const visible = sortExperiencesByEndDate(filtered);
  return (
    <>
      <fieldset className="experience-filters">
        <legend>Filter experience</legend>
        {filters.map(([value, label]) => (
          <label key={value}>
            <input
              type="radio"
              name="career-filter"
              value={value}
              checked={filter === value}
              onChange={() => selectFilter(value)}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Showing {visible.length} experience entries.
      </p>
      <div className="experience-list">
        {visible.map((item) => (
          <article className="experience-entry" id={item.id} key={item.id}>
            <div className="experience-entry-meta">
              <h2>{item.role}</h2>
              <p>{item.company}</p>
              <span>
                {item.date} · {item.location}
              </span>
            </div>
            <ul>
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <p className="experience-categories">
              {item.categories
                .map((category) =>
                  category === "engineering"
                    ? "Engineering & AI"
                    : "Operations & Leadership"
                )
                .join(" · ")}
            </p>
            {item.operationsCaseStudyId && (
              <Link
                className="experience-case-link"
                href={`/operations/${item.operationsCaseStudyId}`}
                aria-label={`Related operations case study for ${item.role}`}
              >
                Related operations case study <span aria-hidden="true">↗</span>
              </Link>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
