import React from "react";

const FolderGlyph = () => (
  <svg width="58" height="48" viewBox="0 0 64 52" aria-hidden="true">
    <path d="M4 12a4 4 0 0 1 4-4h15l5 5h28a4 4 0 0 1 4 4v3H4z" className="folder__tab" />
    <rect x="4" y="16" width="56" height="32" rx="4" className="folder__body" />
    <path
      d="M45 40.5 39.8 35.4a3.1 3.1 0 0 1 5.2-3.3 3.1 3.1 0 0 1 5.2 3.3z"
      className="folder__heart"
    />
  </svg>
);

const TerminalGlyph = () => (
  <svg width="52" height="48" viewBox="0 0 56 52" aria-hidden="true">
    <rect x="3" y="6" width="50" height="40" rx="6" className="term-icon__body" />
    <rect x="3" y="6" width="50" height="9" rx="4" className="term-icon__bar" />
    <path d="m13 24 6 5-6 5" className="term-icon__glyph" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23 35h11" className="term-icon__glyph" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const DesktopIcon = ({ label, type = "folder", active, onClick }) => (
  <button
    className={`desktop-icon ${active ? "desktop-icon--active" : ""}`}
    onClick={onClick}
    aria-label={`Open ${label}`}
  >
    {type === "terminal" ? <TerminalGlyph /> : <FolderGlyph />}
    <span className="desktop-icon__label">{label}</span>
  </button>
);

export default DesktopIcon;
