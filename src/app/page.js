import Link from "next/link";
import { Masthead, End } from "@/components/studio/Frame";
import Illustration from "@/components/studio/Illustration";
import {
  svg,
  plane,
  icon,
  plate,
  noise,
  vista,
  scenes,
} from "@/components/studio/art";
import Image from "next/image";
import { homeStructuredData, jsonLd } from "@/lib/seo";
import Journey from "@/components/studio/Journey";
const roles = [
  ["2021–22", "Expo 2020 Dubai", "Protocol & guest services"],
  ["2023–26", "Green River College", "Event & program coordinator"],
  ["2024", "PACCAR Parts", "IT operations intern"],
  ["2025", "Spotify", "Backend engineer intern"],
];
const path =
  "M0 92 C220 120 360 28 516 70 S770 154 898 88 C991 38 914 7 896 50 C850 174 1204 44 1440 46";
const line = svg(
  "0 0 1440 174",
  `<path class="route-line" d="${path}" stroke="currentColor" stroke-width="2"/><circle cx="184" cy="78" r="7" fill="currentColor"/><circle cx="1250" cy="54" r="7" fill="currentColor"/><g class="aircraft">${plane}</g>`,
  "flight"
).replace("<svg ", '<svg preserveAspectRatio="none" ');
export default function Home() {
  return (
    <div className="studio">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(homeStructuredData()) }}
      />
      <main>
        <div id="home" className="cinematic">
          <Masthead />
          <div id="main-content" tabIndex={-1}>
            <Image
              unoptimized
              width={1600}
              height={1068}
              className="portrait"
              src="/images/professional-portrait-optimized.webp"
              alt="Portrait of Alston Dsouza"
              fetchPriority="high"
              loading="eager"
            />
            <div className="intro">
              <div className="eyebrow">
                <i></i> Between two worlds &nbsp; / &nbsp; A life in motion
              </div>
              <h1>
                ALSTON <br />
                DSOUZA<span>.</span>
              </h1>
              <p>
                Software engineer &amp; operations professional.
                <br />
                Raised in Dubai. Based in Washington.
              </p>
              <div className="paths">
                <Link prefetch={false} href="/projects">
                  Engineering ↗
                </Link>
                <Link prefetch={false} href="/operations">
                  Operations ↗
                </Link>
              </div>
              <div className="direct">
                <Link prefetch={false} href="/experience">
                  Experience
                </Link>
                <Link prefetch={false} href="/resumes">
                  Résumés
                </Link>
                <Link prefetch={false} href="/contact">
                  Contact
                </Link>
              </div>
            </div>
            <button
              className="flightbox"
              data-follow
              aria-label="Follow the journey from Dubai to Washington"
            >
              <Illustration art={line} />
            </button>
            <button
              className="cities"
              data-open="Clock"
              aria-label="Two Cities, One Clock. Compare times"
            >
              <span>
                Dubai <time data-city="Dubai"></time>
              </span>
              <b>Two Cities, One Clock ↗</b>
              <span>
                Seattle <time data-city="Seattle"></time>
              </span>
            </button>
          </div>
        </div>
        <section id="crossing" tabIndex={-1} aria-label="Journey">
          <div className="eyebrow">01 / Between two worlds</div>
          <h2>
            From sand to <em>evergreen.</em>
          </h2>
          <Journey
            backdrop={<Illustration art={vista("home")} />}
            chapters={scenes}
          />
        </section>
        <section id="projects" className="evidence">
          <div>
            <div className="eyebrow">02 / Selected work</div>
            <h2>
              Systems <em>&amp;</em> people.
            </h2>
          </div>
          <div className="evidence-grid">
            <article>
              <h3>Engineering</h3>
              <Link
                prefetch={false}
                href="/projects/running-start-support-portal"
              >
                Running Start Support Portal ↗
              </Link>
              <p>
                Searchable FAQs for students. I developed REST APIs and MySQL
                data structures and led deployment with a four-person team.
              </p>
              <Link prefetch={false} href="/projects/salamander-tracker">
                Salamander Tracker ↗
              </Link>
              <p>Computer vision and frame analysis for ecological research.</p>
            </article>
            <article>
              <h3>Operations</h3>
              <Link
                prefetch={false}
                href="/operations/campus-program-event-delivery"
              >
                Campus program delivery ↗
              </Link>
              <p>
                At Green River College I planned 35+ programs a year, managed
                $45,000 in annual budgets and coordinated teams of 15+.
              </p>
              <Link
                prefetch={false}
                href="/operations/international-protocol-guest-operations"
              >
                International protocol ↗
              </Link>
              <p>
                Guest services, accreditation and scheduling at Expo 2020 Dubai.
              </p>
            </article>
          </div>
          <div id="experience" className="board">
            <span>Career departures &nbsp; / &nbsp; Selected roles</span>
            {roles.map(([year, org, role]) => (
              <Link prefetch={false} key={org} href="/experience">
                <span>{year}</span>
                <strong>{org}</strong>
                <span>{role}</span>
                <b>↗</b>
              </Link>
            ))}
          </div>
        </section>
        <section className="chapter" id="journey">
          <div>
            <div className="eyebrow">03 / Class of 2026</div>
            <h2>
              From campus
              <br />
              to <em>the stage.</em>
            </h2>
            <p>
              In June 2026 I graduated from Green River College with a Bachelor
              of Applied Science in Software Development. I also had the
              opportunity to speak at commencement.
            </p>
            <button className="pill" data-open="Memories">
              Open the album ↗
            </button>
          </div>
          <figure>
            <Image
              unoptimized
              width={1600}
              height={1067}
              src="/images/graduation-celebration-optimized.webp"
              loading="lazy"
              alt="Alston waving from the commencement stage"
            />
            <figcaption>
              Green River College · Commencement speaker · 2026
            </figcaption>
          </figure>
        </section>
        <section className="invitation">
          <div className="eyebrow">04 / Beyond the résumé</div>
          <h2>Take the scenic route.</h2>
          <div className="tickets">
            <Link prefetch={false} href="/guide">
              <Illustration art={plate("Bookshelf")} />
              Field Guide ↗
            </Link>
            <Link prefetch={false} href="/os">
              <Illustration art={icon("Terminal")} />
              Alston OS ↗
            </Link>
            <button data-open="Arcade">
              <Illustration art={icon("Arcade")} />
              Arcade ↗
            </button>
            <button data-open="Passport">
              <Illustration art={icon("Passport")} />
              Passport ↗
            </button>
          </div>
          <button className="pill" data-surprise>
            ⚄ &nbsp; Pick my next stop
          </button>
        </section>
      </main>
      <End />
      <Illustration art={noise} />
    </div>
  );
}
