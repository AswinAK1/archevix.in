"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient animated backdrop driven by the GIF artwork in /public/videos.
 *
 * Motion model borrowed from the supplied obsidian-gold / midnight-contours
 * studies: a slightly overscanned cover image that drifts on a long sine loop
 * and leans with the cursor, aurora light pools, a slow gold shimmer sweep and
 * a handful of floating motes.
 *
 * The pointer parallax runs on a single rAF loop that eases towards the cursor
 * position, and every layer is offset by a different depth so the scene reads
 * as a stack rather than one flat sheet. Everything is transform/opacity only,
 * pauses while offscreen or the tab is hidden, and stays still when the
 * visitor prefers reduced motion.
 */

const MOTES = [
  { left: "9%", top: "68%", size: 3, delay: 0, duration: 17 },
  { left: "21%", top: "82%", size: 4, delay: 3.5, duration: 21 },
  { left: "33%", top: "55%", size: 2, delay: 7, duration: 15 },
  { left: "44%", top: "76%", size: 3, delay: 1.5, duration: 23 },
  { left: "57%", top: "88%", size: 4, delay: 9, duration: 19 },
  { left: "66%", top: "63%", size: 2, delay: 5, duration: 16 },
  { left: "78%", top: "80%", size: 3, delay: 12, duration: 22 },
  { left: "89%", top: "58%", size: 2, delay: 2.5, duration: 18 },
];

/** Travel in px from the centre of the viewport to either edge. */
const TRAVEL_X = 30;
const TRAVEL_Y = 22;
/** Damping factor for the cursor follow (higher = snappier). */
const EASE = 0.12;
/** Stop the loop once we are this close to the target, in px. */
const SETTLE = 0.05;

const DEPTH = {
  image: 1,
  aurora: -0.45,
  sweep: 0.32,
  motes: -0.7,
};

export function AmbientBackdrop({
  src,
  className = "",
  priority = false,
}: {
  src: string;
  className?: string;
  priority?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const motesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const glow = glowRef.current;
    const aurora = auroraRef.current;
    const sweep = sweepRef.current;
    const motes = motesRef.current;

    for (const el of [frame, glow, aurora, sweep, motes]) {
      if (el) el.style.willChange = "transform";
    }

    // Touch devices get a gentler lean so drag-scrolling does not feel wobbly.
    const travel = window.matchMedia("(pointer: coarse)").matches ? 0.5 : 1;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let glowX = 0;
    let glowY = 0;
    let glowReady = false;
    let raf = 0;
    let visible = true;

    const move = (el: HTMLElement | null, depth: number) => {
      if (!el) return;
      const x = (currentX * depth).toFixed(2);
      const y = (currentY * depth).toFixed(2);
      el.style.transform =
        depth === DEPTH.image
          ? `translate3d(${x}px, ${y}px, 0) rotate(${(currentX * 0.012).toFixed(3)}deg)`
          : `translate3d(${x}px, ${y}px, 0)`;
    };

    const step = () => {
      currentX += (targetX - currentX) * EASE;
      currentY += (targetY - currentY) * EASE;

      if (glowReady && glow) {
        glowX += (pointerX - glowX) * 0.09;
        glowY += (pointerY - glowY) * 0.09;
        glow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        glow.style.opacity = "1";
      }

      move(frame, DEPTH.image);
      move(aurora, DEPTH.aurora);
      move(sweep, DEPTH.sweep);
      move(motes, DEPTH.motes);

      const settled =
        Math.abs(targetX - currentX) <= SETTLE &&
        Math.abs(targetY - currentY) <= SETTLE &&
        (!glowReady ||
          (Math.abs(pointerX - glowX) <= 0.6 && Math.abs(pointerY - glowY) <= 0.6));

      if (settled) {
        currentX = targetX;
        currentY = targetY;
        move(frame, DEPTH.image);
        move(aurora, DEPTH.aurora);
        move(sweep, DEPTH.sweep);
        move(motes, DEPTH.motes);
        raf = 0;
      } else {
        raf = requestAnimationFrame(step);
      }
    };

    const start = () => {
      if (raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      const nx = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
      // Cursor on the right/bottom pushes the scene towards the left/top.
      targetX = -nx * TRAVEL_X * 2 * travel;
      targetY = -ny * TRAVEL_Y * 2 * travel;

      const rect = (frame.parentElement ?? frame).getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      if (!glowReady) {
        glowX = pointerX;
        glowY = pointerY;
        glowReady = true;
      }
      start();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (glow) glow.style.opacity = "0";
      glowReady = false;
      start();
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else {
        start();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else if (visible) {
          start();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(frame);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div ref={frameRef} className="absolute inset-[-4%]">
        <div className="ambient-drift absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            draggable={false}
            decoding="async"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="h-full w-full select-none object-cover object-center"
          />
        </div>
      </div>

      <div ref={glowRef} className="ambient-glow absolute left-0 top-0 opacity-0" />

      <div ref={auroraRef} className="absolute inset-[-6%]">
        <div className="ambient-aurora absolute inset-0" />
      </div>

      <div ref={sweepRef} className="absolute inset-[-6%]">
        <div className="ambient-sweep absolute inset-0" />
      </div>

      <div ref={motesRef} className="ambient-motes absolute inset-0">
        {MOTES.map((mote, index) => (
          <span
            key={index}
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: `${mote.delay}s`,
              animationDuration: `${mote.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
