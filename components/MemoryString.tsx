
"use client";

import { useEffect, useState } from "react";

export default function MemoryString() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const maximum =
          document.documentElement.scrollHeight -
          window.innerHeight;

        const next = maximum > 0
          ? window.scrollY / maximum
          : 0;

        setProgress(Math.max(0, Math.min(1, next)));
      });
    };

    window.addEventListener("scroll", update, {
      passive: true,
    });

    window.addEventListener("resize", update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <svg
      className="memory-string"
      viewBox="0 0 100 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="thread-shadow">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>

      <path
        d="
          M 50 0
          C 15 50, 85 90, 50 130
          S 15 210, 50 250
          S 85 330, 50 375
          S 15 450, 50 500
          S 85 580, 50 625
          S 15 700, 50 750
          S 85 830, 50 875
          S 15 950, 50 1000
        "
        fill="none"
        stroke="#b97991"
        strokeWidth="2.5"
        opacity=".25"
        strokeLinecap="round"
      />

      <path
        d="
          M 50 0
          C 15 50, 85 90, 50 130
          S 15 210, 50 250
          S 85 330, 50 375
          S 15 450, 50 500
          S 85 580, 50 625
          S 15 700, 50 750
          S 85 830, 50 875
          S 15 950, 50 1000
        "
        fill="none"
        stroke="#d77f9e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1"
        strokeDashoffset={1 - progress}
        pathLength="1"
      />
    </svg>
  );
}
