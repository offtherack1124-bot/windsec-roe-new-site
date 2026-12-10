import { useEffect, useRef } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useStageEffects() {
  useEffect(() => {
    if (reduced()) return;

    const feature = document.querySelector<HTMLElement>(".feature-strip");
    const detection = document.querySelector<HTMLElement>(".detection-section");
    const rows = [...document.querySelectorAll<HTMLElement>(".detection-item")];
    const seals = [...document.querySelectorAll<HTMLElement>(".edition-seal")];
    const cards = [...document.querySelectorAll<HTMLElement>(".feature-strip article")];
    let settle = 0;
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (feature) {
          const rect = feature.getBoundingClientRect();
          const mid = (rect.top + rect.height / 2) / window.innerHeight;
          const tilt = Math.max(-2.5, Math.min(2.5, (0.5 - mid) * 5));
          feature.style.transform = Math.abs(tilt) < 0.2 ? "" : `perspective(1400px) rotateX(${tilt.toFixed(2)}deg)`;
        }

        if (detection) {
          detection.classList.add("is-scrolling");
          window.clearTimeout(settle);
          settle = window.setTimeout(() => {
            detection.classList.remove("is-scrolling");
            for (const row of rows) row.style.transform = "";
          }, 140);
          const viewMid = window.innerHeight * 0.5;
          for (const row of rows) {
            const rect = row.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
            const dist = Math.abs(rect.top + rect.height / 2 - viewMid);
            const pinch = Math.min(0.06, dist / window.innerHeight / 4);
            row.style.transform = pinch < 0.01 ? "" : `scaleY(${(1 - pinch).toFixed(3)})`;
          }
        }

        const editions = document.querySelector<HTMLElement>(".editions-section");
        if (editions && seals.length) {
          const rect = editions.getBoundingClientRect();
          const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / (rect.height * 0.45)));
          const turn = progress * 180;
          for (const seal of seals) seal.style.transform = `rotateY(${turn.toFixed(1)}deg)`;
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const cleanups: Array<() => void> = [];
    for (const card of cards) {
      const onDown = (event: PointerEvent) => {
        const nudge = Math.max(-14, Math.min(14, event.clientX - card.getBoundingClientRect().left - card.clientWidth / 2));
        card.classList.add("is-hit");
        card.style.transition = "none";
        card.style.transform = `translate(${nudge * 0.15}px, -6px)`;
        requestAnimationFrame(() => {
          card.style.transition = "transform 480ms cubic-bezier(0.2, 0.8, 0.2, 1)";
          card.style.transform = "";
        });
        window.setTimeout(() => card.classList.remove("is-hit"), 420);
      };
      card.addEventListener("pointerdown", onDown);
      cleanups.push(() => card.removeEventListener("pointerdown", onDown));
    }

    const started = document.querySelector<HTMLElement>(".get-started-section");
    const steps = [...document.querySelectorAll<HTMLElement>(".install-steps li")];
    const cursors = [...document.querySelectorAll<HTMLElement>(".agent-cursor")];
    let built = false;
    const builder = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || built || !started) return;
        built = true;
        steps.forEach((step, index) => {
          window.setTimeout(() => {
            const rect = step.getBoundingClientRect();
            const host = started.getBoundingClientRect();
            cursors.forEach((cursor, cursorIndex) => {
              cursor.style.opacity = "1";
              cursor.style.transform = `translate(${rect.left - host.left + 12 + cursorIndex * 14}px, ${rect.top - host.top + 6}px)`;
            });
            if (index === steps.length - 1) {
              window.setTimeout(() => cursors.forEach((cursor) => {
                cursor.style.opacity = "0";
              }), 700);
            }
          }, 280 + index * 460);
        });
      },
      { threshold: 0.4 },
    );
    if (started) builder.observe(started);

    const gap = document.querySelector<HTMLElement>(".gap-section");
    const gapObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        gap?.classList.add("is-open");
        gapObserver.disconnect();
      },
      { threshold: 0.2 },
    );
    if (gap) gapObserver.observe(gap);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
      cleanups.forEach((fn) => fn());
      builder.disconnect();
      gapObserver.disconnect();
    };
  }, []);
}

export function DemoFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = reduced();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!reducedMotion) video.currentTime = 0;
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="demo-film"
      src="/demo.mp4"
      muted
      loop
      playsInline
      aria-label="Roe inspecting a page for hidden agent instructions"
    />
  );
}

export function GapField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced()) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const points = Array.from({ length: 900 }, (_, index) => {
      const col = index % 30;
      const row = Math.floor(index / 30);
      const homeX = (col / 29) * 2 - 1;
      const homeY = (row / 29) * 2 - 1;
      return { homeX, homeY, x: homeX, y: homeY };
    });
    let pointerX = 3;
    let pointerY = 3;
    let frame = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * devicePixelRatio));
      canvas.height = Math.max(1, Math.floor(rect.height * devicePixelRatio));
    };
    resize();
    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onLeave = () => {
      pointerX = 3;
      pointerY = 3;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const point of points) {
        const dx = point.x - pointerX;
        const dy = point.y - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.28) {
          const push = (0.28 - dist) * 0.22;
          point.x += (dx / (dist || 1)) * push;
          point.y += (dy / (dist || 1)) * push;
        }
        point.x += (point.homeX - point.x) * 0.08;
        point.y += (point.homeY - point.y) * 0.08;
        context.fillStyle = "#2a22f6";
        context.fillRect(
          ((point.x + 1) / 2) * canvas.width,
          ((point.y + 1) / 2) * canvas.height,
          2.2 * devicePixelRatio,
          2.2 * devicePixelRatio,
        );
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="gap-field" aria-hidden="true" />;
}

const TUNNEL_WORDS = ["hidden text", "standing rule", "send", "forward", "memory", "unicode"];

export function Tunnel() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host || reduced()) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const streaks = Array.from({ length: 48 }, (_, index) => ({
      angle: (index / 48) * Math.PI * 2,
      z: Math.random(),
      word: TUNNEL_WORDS[index % TUNNEL_WORDS.length] ?? "",
    }));
    let progress = 0;
    let frame = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * devicePixelRatio));
      canvas.height = Math.max(1, Math.floor(rect.height * devicePixelRatio));
    };
    resize();
    const onScroll = () => {
      const rect = host.getBoundingClientRect();
      progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    };
    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      context.font = `${13 * devicePixelRatio}px "IBM Plex Mono", monospace`;
      context.textAlign = "center";
      for (const streak of streaks) {
        const z = (streak.z + progress) % 1;
        const depth = 0.12 + z * z;
        context.save();
        context.translate(cx + Math.cos(streak.angle) * canvas.width * 0.46 * depth, cy + Math.sin(streak.angle) * canvas.height * 0.42 * depth);
        context.rotate(streak.angle);
        context.scale(0.6 + depth * 2.2, 0.45 + depth * 0.4);
        context.fillStyle = `rgba(255,255,255,${0.2 + depth * 0.65})`;
        context.fillText(streak.word, 0, 0);
        context.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="tunnel-section" aria-label="What the agent is already reading">
      <canvas ref={ref} className="tunnel-canvas" />
      <p>The agent is already reading.</p>
    </section>
  );
}

export function ThreatRing({
  items,
}: {
  items: Array<{ name: string; severity: string; example: string }>;
}) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const cards = [...root.querySelectorAll<HTMLElement>(".threat-card")];
    let angle = 0;
    let dragging = false;
    let lastX = 0;
    let velocity = reduced() ? 0 : 0.0035;
    let frame = 0;

    const layout = () => {
      cards.forEach((card, index) => {
        const theta = (index / cards.length) * Math.PI * 2 + angle;
        const depth = Math.cos(theta);
        const x = Math.sin(theta) * 500;
        const visible = depth > 0.42;
        card.style.transform = `translate(-50%, 0) translate(${x.toFixed(1)}px, ${(depth * -18).toFixed(1)}px) scale(${(0.86 + Math.max(0, depth) * 0.14).toFixed(3)})`;
        card.style.opacity = visible ? String(Math.min(1, (depth - 0.42) / 0.4)) : "0";
        card.style.zIndex = String(Math.round((depth + 1) * 20));
      });
    };

    const tick = () => {
      if (!dragging) angle += velocity;
      layout();
      frame = requestAnimationFrame(tick);
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      root.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const delta = event.clientX - lastX;
      lastX = event.clientX;
      angle += delta * 0.005;
      velocity = delta * 0.0004;
    };
    const onUp = () => {
      dragging = false;
    };

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
    };
  }, [items.length]);

  return (
    <div className="threat-ring" ref={stage}>
      {items.map((item) => (
        <article className="threat-card" key={item.name}>
          <p>{item.severity}</p>
          <h3>{item.name}</h3>
          <span>{item.example}</span>
        </article>
      ))}
    </div>
  );
}
