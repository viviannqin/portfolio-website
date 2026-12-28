"use client";
import React, { useEffect, useState } from "react";

const formatDate = (d) =>
  d
    .toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    .replace(",", "");

const formatTime = (d) =>
  d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const MenuBar = ({ onOpenFolder, onOpenTerminal }) => {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="menubar">
      <div className="flex items-center gap-6">
        <button className="menubar__brand" onClick={onOpenTerminal}>
          <span className="opacity-70">&gt;_</span> vivian.sh
        </button>
        <nav className="hidden sm:flex items-center gap-5">
          <button className="menubar__item" onClick={() => onOpenFolder("projects")}>
            Portfolio
          </button>
          <button className="menubar__item" onClick={onOpenTerminal}>
            Terminal
          </button>
          <button className="menubar__item" onClick={() => onOpenFolder("about")}>
            About
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <svg className="hidden sm:block" width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
          <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0L8 11.5Z" />
          <path d="M3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.1 1.1a5 5 0 0 0-7 0L3.4 6.8Z" opacity=".85" />
          <path d="M1.2 4.6a9.6 9.6 0 0 1 13.6 0l-1.1 1.1a8 8 0 0 0-11.4 0L1.2 4.6Z" opacity=".7" />
        </svg>
        <svg className="hidden sm:block" width="22" height="11" viewBox="0 0 22 11" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="currentColor" opacity=".7" />
          <rect x="2" y="2" width="12" height="7" rx="1.2" fill="currentColor" />
          <rect x="19.5" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".7" />
        </svg>
        <span className="menubar__clock" suppressHydrationWarning>
          {now ? `${formatDate(now)}  ${formatTime(now)}` : ""}
        </span>
      </div>
    </header>
  );
};

export default MenuBar;
