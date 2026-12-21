import Link from "next/link";
import { profile } from "@/data/profile";
const destinations = [
  ["/projects", "Engineering"],
  ["/operations", "Operations"],
  ["/experience", "Experience"],
  ["/resumes", "Résumés"],
  ["/contact", "Contact"],
  ["/guide", "Life"],
];
function Brand() {
  return (
    <Link className="brand" href="/">
      ALSTON<span>.</span>
    </Link>
  );
}
function Commands() {
  return (
    <button className="keys" data-cmd aria-label="Open command palette">
      ⌘ K
    </button>
  );
}
export function Masthead({ skip = true }) {
  return (
    <>
      {skip && (
        <a href="#main-content" className="skip">
          Skip to main content
        </a>
      )}
      <header>
        <Brand />
        <nav aria-label="Primary">
          {destinations.map(([href, label]) => (
            <Link prefetch={false} key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div>
          <button className="quick" data-open="Work">
            Work ↗
          </button>
          <button
            className="round"
            data-theme
            aria-label="Toggle light and dark appearance"
          >
            ◐
          </button>
          <Commands />
          <button className="pill" data-open="Explore">
            Explore ↗
          </button>
        </div>
      </header>
    </>
  );
}
export function End() {
  return (
    <>
      <footer>
        <Brand />
        <div>
          <Link href="/about">About</Link>
          <Link prefetch={false} href="/os">
            Alston OS
          </Link>
          <Link prefetch={false} href="/guide">
            Field Guide
          </Link>
        </div>
        <Commands />
      </footer>
      <nav
        className="socials"
        id="contact-links"
        aria-label="Profiles and contact"
      >
        <a href={profile.links.linkedin}>LinkedIn ↗</a>
        <a href={profile.links.github}>GitHub ↗</a>
        <a href="mailto:alstondsouza35@gmail.com">Email ↗</a>
        <Link href="/resumes">Résumés</Link>
      </nav>
    </>
  );
}
