import { profile } from "@/data/profile";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="ds-container footer-inner">
        <div>
          <p className="footer-name">
            Alston Dsouza<span>.</span>
          </p>
          <p className="ds-secondary">Software engineering · Operations</p>
        </div>
        <nav aria-label="Footer navigation">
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
          <Link href="/resumes">Resumes</Link>
        </nav>
      </div>
      <div className="ds-container footer-bottom">
        <span>© {new Date().getFullYear()} Alston Dsouza</span>
        <Link href="/">Home ↑</Link>
      </div>
    </footer>
  );
}
