import { useMemo, useState } from "react";
import { experience, projects, skills } from "@/lib/profile";

type Source = { name: string; kind: "Role" | "Project"; stack: string[]; text: string };

const SOURCES: Source[] = [
  ...experience.map((job) => ({
    name: `${job.title.split(",")[0]} at ${job.company}`,
    kind: "Role" as const,
    stack: job.stack,
    text: job.points.join(" "),
  })),
  ...projects.map((project) => ({
    name: project.name,
    kind: "Project" as const,
    stack: project.stack,
    text: `${project.problem} ${project.contribution.join(" ")}`,
  })),
];

/** Words to look for when a skill's label is not how it appears in the text. */
const ALIASES: Record<string, string[]> = {
  "Express.js": ["Express"],
  "Message queues": ["queue"],
  "Generative AI": ["Generative AI", "AI-assisted"],
  React: ["React", "MERN"],
  MongoDB: ["MongoDB", "MERN"],
  "Node.js": ["Node.js", "MERN"],
  "GitHub Actions": ["GitHub Actions"],
};

const LAYERS: { group: string; label: string; note: string }[] = [
  { group: "frontend", label: "Interface", note: "What users touch" },
  { group: "backend", label: "APIs and services", note: "Where requests land" },
  { group: "ai", label: "AI features", note: "Model-backed workflows" },
  {
    group: "messaging & realtime",
    label: "Messaging and real-time",
    note: "Events between services",
  },
  { group: "data & cache", label: "Data and caching", note: "What gets stored and found" },
  { group: "cloud & devops", label: "Cloud and delivery", note: "Where it runs, how it ships" },
  { group: "observability", label: "Observability", note: "How I know it works" },
];

function shortName(item: string) {
  return item.replace(/\s*\(.*\)$/, "");
}

function escape(term: string) {
  return term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function usesOf(item: string) {
  const name = shortName(item);
  const terms = ALIASES[name] ?? [name];
  return SOURCES.filter((source) =>
    terms.some(
      (term) =>
        source.stack.some((s) => s.toLowerCase() === term.toLowerCase()) ||
        new RegExp(`(^|[^\\w])${escape(term)}([^\\w]|$)`, "i").test(source.text),
    ),
  );
}

export function SkillStack() {
  const index = useMemo(() => {
    const map = new Map<string, Source[]>();
    skills.forEach((group) => group.items.forEach((item) => map.set(item, usesOf(item))));
    return map;
  }, []);

  const busiest = useMemo(
    () => [...index.entries()].sort((a, b) => b[1].length - a[1].length)[0]?.[0] ?? "",
    [index],
  );
  const [selected, setSelected] = useState(busiest);
  const used = useMemo(() => index.get(selected) ?? [], [index, selected]);

  const paired = useMemo(() => {
    const counts = new Map<string, number>();
    used.forEach((source) =>
      index.forEach((sources, item) => {
        if (item !== selected && sources.includes(source)) {
          counts.set(item, (counts.get(item) ?? 0) + 1);
        }
      }),
    );
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([item]) => item);
  }, [index, selected, used]);

  const languages = skills.find((group) => group.group === "languages")?.items ?? [];
  const groupOf = (item: string) =>
    LAYERS.find((layer) => skills.find((g) => g.group === layer.group)?.items.includes(item))
      ?.label ?? "Languages";

  const chip = (item: string) => {
    const count = index.get(item)?.length ?? 0;
    const state = item === selected ? "is-selected" : paired.includes(item) ? "is-paired" : "";
    return (
      <button
        key={item}
        type="button"
        className={`skill-chip ${state}`}
        aria-pressed={item === selected}
        onClick={() => setSelected(item)}
        onMouseEnter={() => setSelected(item)}
        onFocus={() => setSelected(item)}
      >
        {shortName(item)}
        {count > 0 && (
          <span className="skill-uses" aria-label={`used in ${count}`}>
            {Array.from({ length: Math.min(count, 4) }, (_, i) => (
              <i key={i} />
            ))}
          </span>
        )}
      </button>
    );
  };

  return (
    <section id="skills" className="section wrap">
      <div className="section-head" data-reveal>
        <h2>Skills and tools</h2>
        <p>
          My stack, layer by layer, from the interface down to monitoring. Point at any tool to see
          where I’ve used it.
        </p>
      </div>

      <div className="stack" data-reveal>
        <div className="stack-diagram">
          <div className="stack-langs" aria-label="Languages">
            <span className="stack-langs-label">Languages</span>
            <div>{languages.map(chip)}</div>
          </div>
          <div className="stack-layers-wrap">
            <span className="stack-pulse" aria-hidden="true" />
            <ol className="stack-layers">
              {LAYERS.map((layer) => {
                const items = skills.find((g) => g.group === layer.group)?.items ?? [];
                const active = items.includes(selected);
                return (
                  <li key={layer.group} className={`stack-layer ${active ? "is-active" : ""}`}>
                    <div className="stack-label">
                      <strong>{layer.label}</strong>
                      <span>{layer.note}</span>
                    </div>
                    <div className="stack-items">{items.map(chip)}</div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <aside className="stack-panel" aria-live="polite">
          <p className="stack-panel-group">{groupOf(selected)}</p>
          <h3 key={selected}>{shortName(selected)}</h3>
          {used.length > 0 ? (
            <>
              <p className="stack-panel-sub">
                Used in {used.length} {used.length === 1 ? "place" : "places"}
              </p>
              <ul className="stack-uses">
                {used.map((source) => (
                  <li key={source.name}>
                    <span>{source.kind}</span>
                    {source.name}
                  </li>
                ))}
              </ul>
              {paired.length > 0 && (
                <>
                  <p className="stack-panel-sub">Often paired with</p>
                  <div className="stack-paired">
                    {paired.map((item) => (
                      <button key={item} type="button" onClick={() => setSelected(item)}>
                        {shortName(item)}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <p className="stack-panel-sub">
              Part of my toolkit; not tied to a project listed on this page.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
