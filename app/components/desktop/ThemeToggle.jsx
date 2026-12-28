"use client";
import React from "react";
import { THEMES } from "./theme";

const ThemeToggle = ({ theme, setTheme }) => {
  const activeIndex = Math.max(
    0,
    THEMES.findIndex((t) => t.id === theme)
  );

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Theme">
      <span
        className="theme-toggle__thumb"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
        aria-hidden="true"
      />
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          onClick={() => setTheme(t.id)}
          className={`theme-toggle__option ${
            theme === t.id ? "theme-toggle__option--active" : ""
          }`}
        >
          <span aria-hidden="true">{t.icon}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;
