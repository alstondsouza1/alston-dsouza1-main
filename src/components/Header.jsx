"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { isNavigationItemCurrent, primaryNavigation } from "@/data/navigation";

function NavigationLinks({ pathname, onNavigate }) {
  return primaryNavigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      scroll
      aria-current={
        isNavigationItemCurrent(pathname, item) ? "page" : undefined
      }
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  ));
}

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Link href="/" className="header-brand" aria-label="Alston Dsouza home">
          Alston Dsouza<span aria-hidden="true">.</span>
        </Link>
        <nav className="desktop-navigation" aria-label="Primary navigation">
          <NavigationLinks pathname={pathname} />
        </nav>
        <div className="header-controls">
          <ThemeToggle />
          <details
            className="mobile-navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.preventDefault();
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary aria-label="Navigation menu">
              Menu <span aria-hidden="true">☰</span>
            </summary>
            <nav
              aria-label="Mobile navigation"
              onClick={(event) => {
                if (event.target.closest("a"))
                  event.currentTarget.parentElement.open = false;
              }}
            >
              <NavigationLinks pathname={pathname} />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
