import Link from "next/link";
import { Masthead } from "@/components/studio/Frame";
import Illustration from "@/components/studio/Illustration";
export const metadata = {
  title: "Alston OS | Alston Dsouza",
  alternates: { canonical: "/os" },
  openGraph: { title: "Alston OS", url: "/os" },
};
import {
  landscape,
  desert,
  svg,
  plane,
  icon,
  noise,
} from "@/components/studio/art";
const apps = [
  "Journey",
  "Projects",
  "Garage",
  "Golf",
  "Bookshelf",
  "Fragrances",
  "Memories",
  "Settings",
  "Arcade",
  "Lab",
  "Passport",
  "Terminal",
];
export default function Page() {
  return (
    <div className="studio">
      <main id="main-content" tabIndex={-1} className="desktop">
        <Illustration art={landscape()} />
        <Illustration art={desert()} />
        <div className="sky-drift" aria-hidden="true">
          <Illustration art={svg("-32 -25 64 50", plane)} />
        </div>
        <Masthead />
        <div className="timepiece">
          <button data-open="Clock">
            <span className="eyebrow">
              <span id="localcity">Seattle</span> &nbsp; · &nbsp;{" "}
              <span id="today"></span>
            </span>
            <time data-city="Seattle"></time>
          </button>
          <h1 className="sr">Alston OS</h1>
        </div>
        <div className="launchers">
          {apps.map((k) => (
            <button key={k} className={`tile ${k}`} data-open={k}>
              <Illustration art={icon(k)} />
              <span>{k}</span>
            </button>
          ))}
        </div>
        <nav className="dock" aria-label="Desktop tools">
          <Link
            prefetch={false}
            href="/guide"
            aria-label="Field Guide"
            title="Field Guide"
          >
            ✳
          </Link>
          <button id="swap" aria-label="Switch city wallpaper">
            ⇄ <span>Dubai</span>
          </button>
          <button data-surprise>⚄ Surprise me</button>
          <button data-open="Clock" aria-label="Two Cities, One Clock">
            <Illustration art={icon("Clock")} />
          </button>
        </nav>
      </main>
      <Illustration art={noise} />
    </div>
  );
}
