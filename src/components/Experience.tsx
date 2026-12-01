import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/profile";

function monthsBetween(start: string, end?: string) {
  const [sy, sm] = start.split("-").map(Number) as [number, number];
  const now = new Date();
  const [ey, em] = end
    ? (end.split("-").map(Number) as [number, number])
    : [now.getFullYear(), now.getMonth() + 1];
  return Math.max(1, (ey - sy) * 12 + (em - sm));
}

function formatMonths(total: number) {
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** Numbers in a bullet (10,000+, ~60 s, <1 s, 60×+) are set in bold so results scan first. */
const NUMBER = /((?<![A-Za-z])[~<]?\d[\d,]*(?:\+|\s?s\b|×\+?)?)/g;

function highlightNumbers(text: string) {
  return text.split(NUMBER).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="tl-num">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/**
 * Timeline whose rail draws itself as the section scrolls past; each role's node lights when the
 * rail reaches it. Rows dim their siblings on hover so the one you read stays in focus.
 */
export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const first = experience[experience.length - 1]!;
  const total = monthsBetween(first.start);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const progress = reduced ? 1 : Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
      list.style.setProperty("--progress", progress.toFixed(4));
      list.querySelectorAll<HTMLElement>(".tl-item").forEach((item) => {
        const top = item.offsetTop + 10;
        item.classList.toggle("is-lit", progress * rect.height >= top);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="experience" className="section wrap xp">
      <div className="xp-rail" data-reveal>
        <h2>Experience</h2>
        <p className="xp-lede">
          Two product companies since October 2024, from developer to team lead.
        </p>
        <dl className="xp-stats">
          <div>
            <dt>In production</dt>
            <dd suppressHydrationWarning>{formatMonths(total)}</dd>
          </div>
          <div>
            <dt>Companies</dt>
            <dd>{experience.length}</dd>
          </div>
          <div>
            <dt>Current role</dt>
            <dd>Team lead</dd>
          </div>
        </dl>
      </div>

      <div ref={listRef} className="tl">
        <span className="tl-line" aria-hidden="true">
          <span />
        </span>
        <ol className="tl-list">
          {experience.map((job, index) => (
            <li key={job.company} className="tl-item" data-reveal>
              <span className="tl-node" aria-hidden="true" />
              <div className="tl-head">
                <span className="tl-dates">{job.dates}</span>
                <span className="tl-length" suppressHydrationWarning>
                  {formatMonths(monthsBetween(job.start, job.end))}
                </span>
                {index === 0 && <span className="tl-now">Now</span>}
              </div>
              <h3>
                {job.title}{" "}
                <span className="tl-at">
                  at{" "}
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noreferrer">
                      {job.company}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    job.company
                  )}
                </span>
              </h3>
              <p className="tl-place">{job.place}</p>
              <ul className="tl-points">
                {job.points.map((point) => (
                  <li key={point}>{highlightNumbers(point)}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Technologies">
                {job.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
