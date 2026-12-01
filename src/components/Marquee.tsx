import { useEffect, useRef } from "react";

const STACK = [
  "React",
  "TypeScript",
  "Node.js",
  "Go",
  "PostgreSQL",
  "Redis",
  "RabbitMQ",
  "Socket.IO",
  "gRPC",
  "Docker",
  "AWS",
  "Meilisearch",
];

const CRAFT = [
  "API design",
  "Real-time systems",
  "Search",
  "Message queues",
  "Access control",
  "Payments",
  "CI/CD",
  "Observability",
];

function Star({ tone }: { tone: number }) {
  return (
    <svg className={`tape-star tone-${tone % 4}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.8 10.6 12 12-7.2 1.4-11.1 5.4-12 12-.9-6.6-4.8-10.6-12-12C7.2 10.6 11.1 6.6 12 0Z" />
    </svg>
  );
}

/**
 * One tape of text that scrolls forever. Speed picks up with page scroll velocity and eases
 * back; `reverse` runs it the other way. Static under reduced motion.
 */
function Tape({
  items,
  reverse,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className: string;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0;
    let boost = 0;
    let lastY = window.scrollY;
    let last = performance.now();
    let frame = 0;
    let visible = true;

    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const y = window.scrollY;
      boost = boost * 0.92 + Math.min(Math.abs(y - lastY), 120) * 0.9;
      lastY = y;
      const half = el.scrollWidth / 2;
      x -= (60 + boost * 2.2) * dt;
      if (half > 0 && -x >= half) x += half;
      const tx = reverse ? -half - x : x;
      el.style.transform = `translate3d(${tx}px,0,0) skewX(${-Math.min(boost, 60) * 0.06}deg)`;
      if (visible) frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) {
        last = performance.now();
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reverse]);

  return (
    <div className={`tape ${className}`}>
      <div ref={track} className="tape-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {items.map((item, index) => (
              <li key={item}>
                <span>{item}</span>
                <Star tone={index} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <div className="tapes" aria-label="Technologies and areas I work in">
      <Tape items={CRAFT} reverse className="tape-back" />
      <Tape items={STACK} className="tape-front" />
    </div>
  );
}
