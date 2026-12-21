import { expect, it, describe } from "vitest";
import { time } from "@/components/studio/preferences";
import { scenes, vista } from "@/components/studio/art";
import { pitches, nextPitch } from "@/components/studio/pitches";
import sitemap from "@/app/sitemap";

describe("creative routes and interactions", () => {
  const routes = sitemap().map((entry) => new URL(entry.url).pathname);
  it("adds both creative destinations without duplicating professional routes", () => {
    expect(new Set(routes).size).toBe(17);
    expect(routes).toEqual(
      expect.arrayContaining(["/guide", "/os", "/contact", "/resumes"])
    );
  });
  it("keeps all six journey chapters on public pages", () => {
    expect(scenes).toHaveLength(6);
    for (const scene of scenes)
      expect(routes).toContain(scene[4].split("#")[0]);
  });
  it("isolates SVG definitions between the journey and its dialog", () => {
    const ids = (id) =>
      Array.from(vista(id).matchAll(/ id="([^"]+)"/g), (m) => m[1]);
    expect(ids("home").length).toBeGreaterThan(2);
    expect(ids("panel").filter((id) => ids("home").includes(id))).toEqual([]);
  });
  it.each([
    [0, "04:00"],
    [6, "05:00"],
  ])("uses Pacific daylight rules in month %i", (month, expected) => {
    const date = new Date(Date.UTC(2026, month, 1, 12));
    expect(time("Dubai", date)).toBe("16:00");
    expect(time("Seattle", date)).toBe(expected);
  });
  it("advances all three pitches and wraps back to the start", () => {
    expect(pitches.map((_, i) => nextPitch(i))).toEqual([1, 2, 0]);
  });
  it("keeps every pitch solvable using four legal passes", () => {
    for (const route of pitches) {
      expect(new Set(route).size).toBe(5);
      route
        .slice(1)
        .forEach((n, i) =>
          expect(
            n % 3 === route[i] % 3 ||
              Math.floor(n / 3) === Math.floor(route[i] / 3)
          ).toBe(true)
        );
    }
  });
});

import { commands, destinations } from "@/components/studio/destinations";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
describe("command palette", () => {
  it("offers direct professional routes without requiring creative apps", () => {
    expect(commands("Work").map((key) => destinations[key])).toEqual([
      "/projects",
      "/operations",
      "/experience",
      "/resumes",
      "/contact",
      "/about",
    ]);
  });
  it("filters both applications and pages ignoring case and surrounding spaces", () => {
    expect(commands("Search", " gOLf ")).toEqual(["Golf"]);
    expect(commands("Search", "oper")).toEqual(["Operations"]);
    expect(commands("Search", "<script>")).toEqual([]);
  });
});

describe("Coding Lab threshold control", () => {
  const source = readFileSync(
    fileURLToPath(
      new URL("../src/components/studio/panels.js", import.meta.url)
    ),
    "utf8"
  );
  const markup = source.slice(
    source.indexOf("function lab()"),
    source.indexOf("function kickoff()")
  );
  it("associates a visible label and description with the slider", () => {
    expect(markup).toMatch(/<label for="lab-threshold">Threshold/);
    expect(markup).toMatch(
      /<input id="lab-threshold" type="range" aria-describedby="lab-threshold-value"/
    );
    expect(markup).toMatch(/<output id="lab-threshold-value">119<\/output>/);
  });
  it("keeps one stable ID and updates the value when adjusted", () => {
    expect((markup.match(/id="lab-threshold"/g) ?? []).length).toBe(1);
    expect(source).toContain('$("#lab-threshold").oninput = draw');
    expect(source).toContain('$("#lab-threshold-value").textContent');
  });
});
