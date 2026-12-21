"use client";
import { usePathname } from "next/navigation";
import Palette from "./Palette";
import { useEffect, useState } from "react";
import { theme, tick, selectCity, city } from "./preferences";

// Only fetch the application runtime on an explicit launch. Dialog hosts
// persist in the root layout. Their contents belong to the native UI runtime.
export default function Interactive() {
  const [menu, setMenu] = useState(null);
  const pathname = usePathname();
  useEffect(() => {
    const events = new AbortController();
    const options = { signal: events.signal };
    const apply = () => theme();
    apply();
    tick();
    const timer = document.querySelector("time[data-city]")
      ? setInterval(() => tick(), 30000)
      : null;
    matchMedia("(prefers-color-scheme:dark)").addEventListener(
      "change",
      apply,
      options
    );
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("in-frame");
          observer.unobserve(target);
        }
      })
    );
    document
      .querySelectorAll(".board,.tickets,.chapter figure")
      .forEach((e) => observer.observe(e));
    let runtime;
    async function launch(action, app) {
      runtime = await import("./panels");
      if (!events.signal.aborted) runtime[action](app);
    }
    window.addEventListener("resize", () => runtime?.centerPanel(), options);
    document.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest("button");
        if (!t) return;
        if (["Work", "Explore"].includes(t.dataset.open))
          setMenu(t.dataset.open);
        else if (t.dataset.open) launch("openApp", t.dataset.open);
        else if (t.hasAttribute("data-cmd")) setMenu("Search");
        else if (t.hasAttribute("data-surprise")) launch("surprise");
        else if (t.hasAttribute("data-theme")) theme(true);
        else if (t.id === "swap")
          selectCity(city === "Seattle" ? "Dubai" : "Seattle");
        else if (t.hasAttribute("data-follow")) {
          const crossing = document.getElementById("crossing");
          crossing.focus({ preventScroll: true });
          crossing.scrollIntoView({
            behavior:
              matchMedia("(prefers-reduced-motion: reduce)").matches ||
              document.documentElement.dataset.motion === "reduce"
                ? "instant"
                : "smooth",
          });
        }
      },
      options
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          setMenu("Search");
        }
      },
      options
    );
    return () => {
      events.abort();
      clearInterval(timer);
      observer.disconnect();
      document
        .querySelectorAll(".studio dialog[open]")
        .forEach((d) => d.close());
    };
  }, [pathname]);
  return (
    <div className="studio">
      <dialog id="panel" aria-labelledby="appname">
        <div className="rail">
          <span id="appname" />
          <button aria-label="Close" id="close">
            ×
          </button>
        </div>
        <div id="inside" />
      </dialog>
      {menu && <Palette key={menu} mode={menu} dismiss={() => setMenu(null)} />}
    </div>
  );
}
