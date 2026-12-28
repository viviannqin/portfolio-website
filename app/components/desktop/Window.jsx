"use client";
import React, { useRef, useState } from "react";

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

const Window = ({
  title,
  variant,
  active,
  onFocus,
  onClose,
  initialOffset = { x: 0, y: 0 },
  bodyRef,
  children,
}) => {
  const [offset, setOffset] = useState(initialOffset);
  const [maximized, setMaximized] = useState(false);
  const drag = useRef(null);

  const onPointerDown = (e) => {
    onFocus?.();
    if (maximized || e.button !== 0 || e.target.closest("button")) return;
    drag.current = { startX: e.clientX, startY: e.clientY, origin: offset };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!drag.current) return;
    const { startX, startY, origin } = drag.current;
    const maxX = window.innerWidth / 2 - 80;
    const maxY = window.innerHeight / 2 - 60;
    setOffset({
      x: clamp(origin.x + e.clientX - startX, -maxX, maxX),
      y: clamp(origin.y + e.clientY - startY, -maxY, maxY),
    });
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <section
      className={`window window--${variant} ${active ? "window--active" : ""} ${
        maximized ? "window--max" : ""
      }`}
      style={{
        transform: maximized
          ? undefined
          : `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
      }}
      onPointerDown={onFocus}
      aria-label={title}
    >
      <div
        className="window__bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => setMaximized((m) => !m)}
      >
        <div className="window__lights">
          <button className="light light--close" onClick={onClose} aria-label="Close window" />
          <button className="light light--min" onClick={onClose} aria-label="Minimize window" />
          <button
            className="light light--max"
            onClick={() => setMaximized((m) => !m)}
            aria-label={maximized ? "Restore window" : "Maximize window"}
          />
        </div>
        <span className="window__title">{title}</span>
        <span className="window__lights-spacer" aria-hidden="true" />
      </div>
      <div className="window__body" ref={bodyRef}>
        {children}
      </div>
    </section>
  );
};

export default Window;
