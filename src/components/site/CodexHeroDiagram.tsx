"use client";

import { useState } from "react";
import Image from "next/image";

const RETICLE_TICKS = Array.from({ length: 36 }, (_, idx) => {
  const deg = idx * 10;
  const rad = (deg * Math.PI) / 180;
  const r1 = idx % 3 === 0 ? 219 : 223;
  const r2 = 228;
  return {
    deg,
    x1: (250 + Math.cos(rad) * r1).toFixed(2),
    y1: (250 + Math.sin(rad) * r1).toFixed(2),
    x2: (250 + Math.cos(rad) * r2).toFixed(2),
    y2: (250 + Math.sin(rad) * r2).toFixed(2),
    strokeWidth: idx % 3 === 0 ? "0.9" : "0.55",
  };
});

export function CodexHeroDiagram() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto aspect-square w-full max-w-[500px] select-none"
    >
      {/* Subtle rotating astronomical reticle behind sketch */}
      <svg
        viewBox="0 0 500 500"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-ink opacity-[0.12]"
      >
        <g className="reticle-spin" style={{ transformOrigin: "250px 250px" }}>
          <circle
            cx="250"
            cy="250"
            r="228"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="2 6"
          />
          {RETICLE_TICKS.map((tick) => (
            <line
              key={tick.deg}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="currentColor"
              strokeWidth={tick.strokeWidth}
            />
          ))}
        </g>
      </svg>

      {/* Parallax Sketch */}
      <div
        className="relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
        }}
      >
        <Image
          src="/imgs/hero-sketch-light.png"
          alt="Renaissance scientific ink sketch of an armillary sphere, gears, and drafting compass"
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 92vw, 500px"
          className="theme-light-only object-contain"
        />
        <Image
          src="/imgs/hero-sketch-dark.png"
          alt="Ivory and brass scientific engraving of an armillary sphere, gears, and drafting compass"
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 92vw, 500px"
          className="theme-dark-only object-contain"
        />
      </div>
    </div>
  );
}
