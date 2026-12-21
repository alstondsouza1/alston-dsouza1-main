import Link from "next/link";
import { Masthead, End } from "@/components/studio/Frame";
import Illustration from "@/components/studio/Illustration";
export const metadata = {
  title: "The Field Guide | Alston Dsouza",
  alternates: { canonical: "/guide" },
  openGraph: { title: "The Field Guide", url: "/guide" },
};
import { svg, plane, plate, noise } from "@/components/studio/art";
import Image from "next/image";
const topics = {
  Golf: "Golf",
  Clock: "Travel",
  Fragrances: "Fragrances",
  Garage: "Automotive DIY",
  Bookshelf: "Reading",
  Terminal: "Technology",
  Community: "Volunteering",
  Soccer: "Soccer",
};
export default function Page() {
  return (
    <div className="studio guide">
      <Masthead />
      <main id="main-content" tabIndex={-1} className="book">
        <div className="mast">
          <div className="eyebrow">
            <b>✳</b> Personal collection &nbsp; / &nbsp; Vol. 01
          </div>
          <h1>
            The Field <em>Guide</em>
          </h1>
          <button
            aria-label="Open passport"
            className="stamp"
            data-open="Passport"
          >
            DUBAI
            <br />
            <Illustration art={svg("-25 -22 50 44", plane)} />
            <br />
            SEATTLE
          </button>
          <div className="sub">
            <p>Things I’m curious about, on and off the clock.</p>
            <button data-surprise>⚄ &nbsp; Surprise me</button>
          </div>
        </div>
        <div className="plates">
          {[
            "Golf",
            "photo",
            "Fragrances",
            "Garage",
            "Bookshelf",
            "Clock",
            "Soccer",
            "Terminal",
            "grad",
            "Community",
          ].map((k, i) => {
            const photo = k === "photo" || k === "grad";
            const label =
              k === "photo"
                ? "Between two worlds"
                : k === "grad"
                  ? "Commencement, 2026"
                  : topics[k];
            return (
              <button
                key={k}
                className={`specimen ${k}`}
                data-open={
                  k === "photo"
                    ? "Journey"
                    : k === "grad"
                      ? "Memories"
                      : k === "Terminal"
                        ? "Lab"
                        : k
                }
              >
                <span className="index">
                  FIG. {String(i + 1).padStart(2, "0")}
                </span>
                <span className="arrow">↗</span>
                {photo ? (
                  <Image
                    loading={k === "photo" ? "eager" : "lazy"}
                    fetchPriority={k === "photo" ? "high" : "auto"}
                    quality={k === "photo" ? 60 : 75}
                    sizes="(max-width:700px) 90vw, 36vw"
                    width={k === "photo" ? 1200 : 927}
                    height={k === "photo" ? 2134 : 1200}
                    src={
                      k === "photo"
                        ? "/images/me.webp"
                        : "/images/graduation-diploma-optimized.webp"
                    }
                    alt={
                      k === "photo"
                        ? "Alston on a forest walkway"
                        : "Alston receiving his diploma"
                    }
                  />
                ) : (
                  <Illustration art={plate(k)} />
                )}
                <strong>{label}</strong>
              </button>
            );
          })}
        </div>
        <div className="guide-end">
          <button data-open="Passport">Check my stamps ↗</button>
          <Link prefetch={false} href="/os">
            Alston OS ↗
          </Link>
          <button data-open="Work">Professional work ↗</button>
        </div>
      </main>
      <End />
      <Illustration art={noise} />
    </div>
  );
}
