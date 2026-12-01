import { useEffect, useState } from "react";

const STATS = [
  { value: 10, suffix: "K+", label: "Monthly users on GTsetu, the platform I lead" },
  { value: 60, suffix: "×+", label: "Faster search after moving to Meilisearch" },
  { value: 2, suffix: "+ yrs", label: "Building software that runs in production" },
  { value: 2, suffix: "", label: "Product companies, developer to team lead" },
];

/**
 * Counts from 0 to the value once the hero's entrance reaches the stats. The server renders the
 * final number, so the figure is right without JavaScript; the reset to 0 happens while the
 * intro screen still covers the page.
 */
function CountUp({ value, delay }: { value: number; delay: number }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    const intro = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--intro") || "0",
    );
    // Measured from navigation start, like the CSS entrance, so a late hydration stays in sync.
    const startAt = intro * 1000 + delay;
    const duration = 2600;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - startAt) / duration));
      setShown(Math.round(value * (1 - Math.pow(1 - t, 4))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, delay]);

  return <span aria-hidden="true">{shown}</span>;
}

export function HeroStats() {
  return (
    <ul className="hero-stats enter">
      {STATS.map((stat, index) => (
        <li key={stat.label}>
          <span className="stat-num" aria-label={`${stat.value}${stat.suffix}`}>
            <CountUp value={stat.value} delay={700 + index * 200} />
            <span className="stat-suffix" aria-hidden="true">
              {stat.suffix}
            </span>
          </span>
          <span className="stat-label">{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}
