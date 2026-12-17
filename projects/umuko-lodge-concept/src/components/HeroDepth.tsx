"use client";

import { useState } from "react";

export function HeroDepth() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div
      className="hero-depth"
      aria-hidden="true"
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        setTilt({ x: y * -7, y: x * 9 });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
    >
      <div className="depth-orbit depth-orbit-one" />
      <div className="depth-orbit depth-orbit-two" />
      <div className="depth-glass depth-glass-back" />
      <div className="depth-glass depth-glass-front">
        <span className="depth-mark">U</span>
        <span className="depth-caption">A SENSE OF PLACE</span>
      </div>
      <div className="depth-sphere" />
      <div className="depth-star">✳</div>
    </div>
  );
}
