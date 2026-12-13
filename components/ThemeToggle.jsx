"use client";
// Switches between light and dark, and remembers the choice.

import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  // Reads the theme that the startup script in layout.js already applied.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
  }, []);

  // Flips the theme, saves it, and tells the hero animation to recolour.
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
    window.dispatchEvent(new Event("themechange"));
  }

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button className="icon-button" onClick={toggle} aria-label={label} title={label}>
      <Icon name={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
