"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "portfolio-theme";

function applyTheme(value) {
  const root = document.documentElement;
  if (value === "light" || value === "dark") root.dataset.theme = value;
  else root.removeAttribute("data-theme");
}

export default function ThemeToggle() {
  const selectRef = useRef(null);

  useEffect(() => {
    function sync() {
      let saved = "system";
      try {
        const value = localStorage.getItem(STORAGE_KEY);
        if (value === "light" || value === "dark") saved = value;
      } catch {
        // System preference remains available when storage is blocked.
      }
      if (selectRef.current) selectRef.current.value = saved;
      applyTheme(saved);
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function onChange(event) {
    const value = event.target.value;
    applyTheme(value);
    try {
      if (value === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Keep the selected theme for the current page even without storage.
    }
  }

  return (
    <label className="theme-control">
      <span className="sr-only">Color theme</span>
      <select ref={selectRef} defaultValue="system" onChange={onChange}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
