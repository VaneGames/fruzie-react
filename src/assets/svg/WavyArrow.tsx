import React from "react";

export default function WavyArrow() {
  return (
    <svg height="150" width="300">
      {/* Dalgalı çizgi */}
      <path
        d="M10 75 Q 60 20 120 75 T 230 75"
        stroke="#000"
        strokeWidth="3"
        fill="none"
      />

      {/* Ok ucu */}
      <path d="M230 75 L210 65 L210 85 Z" fill="#000" />
    </svg>
  );
}
