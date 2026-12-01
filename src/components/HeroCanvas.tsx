import { useEffect, useRef } from "react";

/**
 * Interactive dot field behind the hero. Dots drift on a slow wave, and the ones near the
 * pointer lift, grow and take the accent colour. Static under reduced motion, paused when the
 * hero is off screen or the tab is hidden.
 */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 28;
    const RADIUS = 180;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let colours = { dot: "", accent: "" };
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const readColours = () => {
      const style = getComputedStyle(document.documentElement);
      colours = {
        dot: style.getPropertyValue("--foreground").trim(),
        accent: style.getPropertyValue("--accent").trim(),
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      ctx.clearRect(0, 0, width, height);
      const t = time / 1000;
      const cols = Math.ceil(width / GAP) + 1;
      const rows = Math.ceil(height / GAP) + 1;
      const ox = (width - (cols - 1) * GAP) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = ox + c * GAP;
          let y = r * GAP + 14;
          const wave = reduced ? 0 : Math.sin(c * 0.35 + t * 0.9) * Math.cos(r * 0.3 + t * 0.6);
          y += wave * 3;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / RADIUS);
          const ease = near * near;
          if (ease > 0) {
            x += (dx / (dist || 1)) * ease * 14;
            y += (dy / (dist || 1)) * ease * 14;
          }

          // Fade the field towards the bottom and the left, where the copy sits.
          const fadeY = Math.min(1, Math.max(0, 1 - y / height) * 1.6);
          const fadeX = Math.min(1, 0.25 + (x / width) * 1.1);
          const base = (0.16 + (wave + 1) * 0.09) * fadeY * fadeX;

          ctx.globalAlpha = Math.min(1, base + ease * 0.85);
          ctx.fillStyle = ease > 0.05 ? colours.accent : colours.dot;
          ctx.beginPath();
          ctx.arc(x, y, 1 + ease * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      if (reduced) start();
    };
    const onLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    readColours();
    resize();
    start();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      start();
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColours();
      start();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const visibility = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting) && !document.hidden;
      if (visible) start();
    });
    visibility.observe(canvas);

    const host = canvas.parentElement ?? canvas;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
