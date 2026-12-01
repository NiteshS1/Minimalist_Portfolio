import { useEffect, useState } from "react";

/**
 * Intro screen on every page load. The exit is pure CSS (it plays even before hydration), so the
 * counter is only decoration and the page never waits on JavaScript.
 */
export function Preloader() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // performance.now() counts from navigation start, so a late hydration jumps to the right value.
    const duration = 1150;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, now / duration);
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * 100));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-top">
        <span>Nitesh Singh</span>
        <span>Full stack engineer</span>
      </div>
      <div className="preloader-words">
        <span>Design</span>
        <span>Build</span>
        <span>Ship</span>
      </div>
      <div className="preloader-bottom">
        <div className="preloader-bar">
          <span />
        </div>
        <span className="preloader-count">{String(count).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
