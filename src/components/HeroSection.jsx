import Image from "next/image";
import { profile } from "@/data/profile";

export default function HeroSection() {
  return (
    <section className="hero ds-container" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="ds-eyebrow hero-kicker">
          <span className="status-dot" /> Dubai roots{" "}
          <span aria-hidden="true">/</span> Seattle based
        </p>
        <h1 id="hero-name">
          {profile.name}
          <span aria-hidden="true">.</span>
        </h1>
        <p className="hero-statement">
          Building systems.
          <br />
          Connecting people.
          <br />
          <em>Delivering impact.</em>
        </p>
        <p className="hero-intro">
          Software engineering and operations professional with experience
          across technology, programs, people, and international environments.
        </p>
        <div className="hero-actions">
          <a className="ds-button" href="#projects">
            Explore my work <span aria-hidden="true">↗</span>
          </a>
          <a className="text-arrow" href="#resumes">
            View resumes <span aria-hidden="true">↗</span>
          </a>
        </div>
        <nav className="hero-social" aria-label="Social links">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a href="mailto:alstondsouza35@gmail.com">Email ↗</a>
        </nav>
      </div>
      <figure className="hero-portrait">
        <div className="hero-image">
          <Image
            src="/images/professional-portrait-optimized.webp"
            alt="Studio portrait of Alston Dsouza wearing a white shirt"
            fill
            priority
            sizes="(max-width: 767px) 90vw, 40vw"
            quality={75}
            className="object-cover"
          />
        </div>
        <figcaption>
          <span>Seattle, Washington</span>
          <span>Dubai → Seattle</span>
        </figcaption>
      </figure>
    </section>
  );
}
