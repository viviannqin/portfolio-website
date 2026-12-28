import React from "react";

// Each cell maps to a class ("a" | "b") so colours can come from theme CSS variables.
const buildPixels = (w, h, fill) => {
  const rects = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = fill(x + 0.5, y + 0.5);
      if (c) rects.push({ x, y, c });
    }
  }
  return rects;
};

const inCircle = (x, y, cx, cy, r) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;

const MOON = buildPixels(16, 16, (x, y) =>
  inCircle(x, y, 8, 8, 7) && !inCircle(x, y, 11.5, 5.5, 6) ? "a" : null
);

const SUN = buildPixels(17, 17, (x, y) => {
  const d = Math.hypot(x - 8.5, y - 8.5);
  if (d <= 4.6) return "a";
  const onRay =
    Math.abs(x - 8.5) < 1 || Math.abs(y - 8.5) < 1 || Math.abs(Math.abs(x - 8.5) - Math.abs(y - 8.5)) < 1;
  return onRay && d > 6 && d < 8.4 ? "b" : null;
});

const makeCloud = (w, h, circles) =>
  buildPixels(w, h, (x, y) => {
    if (!circles.some(([cx, cy, r]) => inCircle(x, y, cx, cy, r))) return null;
    return y > h - 2 ? "b" : "a";
  });

const CLOUDS = {
  large: { w: 30, h: 10, px: makeCloud(30, 10, [[6, 8, 4], [12, 6, 6], [20, 7, 5.2], [26, 8.5, 3.5]]) },
  medium: { w: 22, h: 8, px: makeCloud(22, 8, [[5, 6.5, 3.5], [11, 4.5, 4.8], [17, 6, 4]]) },
  small: { w: 14, h: 6, px: makeCloud(14, 6, [[4, 4.5, 2.8], [8.5, 3.2, 3.6], [11.5, 4.8, 2.4]]) },
};

const PixelSvg = ({ w, h, px, size, className, style }) => (
  <svg
    viewBox={`0 0 ${w} ${h}`}
    width={w * size}
    height={h * size}
    shapeRendering="crispEdges"
    className={className}
    style={style}
    aria-hidden="true"
  >
    {px.map(({ x, y, c }) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className={`px-${c}`} />
    ))}
  </svg>
);

// Deterministic PRNG so server and client render identical star fields.
const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const STARS = (() => {
  const rand = seeded(42);
  return Array.from({ length: 46 }, (_, i) => ({
    left: rand() * 100,
    top: rand() * 72,
    size: rand() > 0.82 ? "sparkle" : "dot",
    delay: (rand() * 4).toFixed(2),
    duration: (2.5 + rand() * 3).toFixed(2),
    key: i,
  }));
})();

const CLOUD_LAYOUT = [
  { type: "large", size: 6, left: "-2%", bottom: "16%", drift: 38 },
  { type: "medium", size: 5, left: "14%", bottom: "6%", drift: 46 },
  { type: "small", size: 5, left: "40%", bottom: "11%", drift: 30 },
  { type: "large", size: 5, left: "70%", bottom: "4%", drift: 52 },
  { type: "medium", size: 6, left: "84%", bottom: "20%", drift: 42 },
];

const Sky = () => (
  <div className="sky" aria-hidden="true">
    <div className="sky__layer sky__layer--night" />
    <div className="sky__layer sky__layer--sunset" />
    <div className="sky__layer sky__layer--morning" />

    <div className="sky__stars">
      {STARS.map((s) => (
        <span
          key={s.key}
          className={`star star--${s.size}`}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>

    <PixelSvg w={17} h={17} px={SUN} size={6} className="sky__sun" />
    <PixelSvg w={16} h={16} px={MOON} size={5} className="sky__moon" />

    {CLOUD_LAYOUT.map((c, i) => {
      const cloud = CLOUDS[c.type];
      return (
        <PixelSvg
          key={i}
          w={cloud.w}
          h={cloud.h}
          px={cloud.px}
          size={c.size}
          className="sky__cloud"
          style={{ left: c.left, bottom: c.bottom, animationDuration: `${c.drift}s` }}
        />
      );
    })}
  </div>
);

export default Sky;
