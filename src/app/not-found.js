import Link from "next/link";
import { Masthead, End } from "@/components/studio/Frame";
export const metadata = { title: "Wrong turn | Alston Dsouza" };
export default function NotFound() {
  return (
    <div className="studio">
      <Masthead />
      <main id="main-content" className="detour">
        <p className="eyebrow">404 / Dubai · Washington</p>
        <h1>
          One wrong <em>turn.</em>
        </h1>
        <svg viewBox="0 0 600 110" aria-hidden="true" fill="none">
          <path
            className="route-line"
            d="M0 63 Q100 15 190 66 C320 149 323 -34 247 18 S415 96 558 32"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path fill="currentColor" d="M548 22l34 2-26 23 2-15z" />
        </svg>
        <p>
          Somewhere between Dubai and Washington, this link went off course.
        </p>
        <div className="paths">
          <Link href="/">Back home</Link>
          <Link href="/guide">Field Guide ↗</Link>
        </div>
      </main>
      <End />
    </div>
  );
}
