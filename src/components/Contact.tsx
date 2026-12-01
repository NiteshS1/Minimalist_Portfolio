import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUp, ArrowUpRight, CalendarDays, Check, Copy, Download, Mail } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { profile } from "@/lib/profile";

function usePuneTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
    const update = () => setTime(format.format(new Date()).toUpperCase());
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

/** Pulls the element toward the pointer while it hovers, then springs back. */
function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches)
      return;
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}

export function Contact() {
  const time = usePuneTime();
  const magnetic = useMagnetic<HTMLAnchorElement>();
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast("Email address copied");
    } catch {
      setToast("Couldn’t copy. Select the address instead.");
    }
  }

  const links = [
    { label: "GitHub", note: "Code and side projects", href: profile.github, icon: ArrowUpRight },
    { label: "LinkedIn", note: "Career history", href: profile.linkedin, icon: ArrowUpRight },
    { label: "X", note: "Posts and updates", href: profile.x, icon: ArrowUpRight },
    { label: "Resume", note: "PDF download", href: resume.url, icon: Download, download: true },
  ];

  return (
    <div className="closing">
      <section id="contact" className="contact">
        <div className="contact-inner wrap">
          <div className="contact-top" data-reveal>
            <span>Contact</span>
            <span suppressHydrationWarning>Pune, India{time && ` · ${time} IST`}</span>
          </div>

          <h2 className="contact-title" data-reveal>
            Have a role or a hard backend problem? <span>Let’s talk.</span>
          </h2>

          <button
            type="button"
            className="contact-email"
            onClick={copyEmail}
            aria-label={`Copy email address ${profile.email}`}
            data-reveal
          >
            <span className="contact-email-text" aria-hidden="true">
              {profile.email.split("").map((char, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {char}
                </span>
              ))}
            </span>
            <span className="contact-email-hint">
              {toast ? <Check size={16} /> : <Copy size={16} />}
              {toast ? "Copied" : "Click to copy"}
            </span>
          </button>

          <div className="contact-actions" data-reveal>
            <a
              ref={magnetic}
              href={profile.cal}
              target="_blank"
              rel="noreferrer"
              className="magnetic"
            >
              <CalendarDays size={18} />
              Book a call
            </a>
            <a href={`mailto:${profile.email}`} className="contact-secondary">
              <Mail size={18} />
              Email me
            </a>
            <p>
              I’m open to full-time engineering roles. Pick a time on{" "}
              <a href={profile.cal} target="_blank" rel="noreferrer">
                Cal.com
              </a>{" "}
              or send me an email.
            </p>
          </div>

          <ul className="contact-rows" data-reveal>
            {links.map(({ label, note, href, icon: Icon, download }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  {...(download ? { download: "Nitesh_Singh_Resume.pdf" } : {})}
                >
                  <span className="contact-row-label">{label}</span>
                  <span className="contact-row-note">{note}</span>
                  <Icon size={22} className="contact-row-icon" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="contact-wordmark" aria-hidden="true">
        Nitesh Singh
      </div>

      <footer className="footer wrap">
        <p>© {new Date().getFullYear()} Nitesh Singh</p>
        <p>Built with React and TanStack Start</p>
        <a href="#top" className="link">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>

      <div className={`toast ${toast ? "is-shown" : ""}`} role="status">
        {toast}
      </div>
    </div>
  );
}
