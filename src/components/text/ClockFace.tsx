import React from "react";

interface ClockFaceProps {
  radius?: number;
  glassOpacity?: number;
}

const ClockFace: React.FC<ClockFaceProps> = ({
  radius = 200,
  glassOpacity = 1,
}) => {
  const minRadius = 180;
  const maxRadius = 320;
  const finalRadius = Math.min(Math.max(radius, minRadius), maxRadius);
  const romanNumbers = [
    "XII",
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
  ];

  return (
    <div
      style={{
        position: "relative",
        width: finalRadius * 2,
        height: finalRadius * 2,
        borderRadius: "50%",
        overflow: "hidden",
      }}
    >
      {/* GLASS OVERLAY */}
      <div
        className="clock-glass"
        style={{
          position: "absolute",
          inset: 0,
          backdropFilter: `blur(${glassOpacity * 10}px)`,
          WebkitBackdropFilter: `blur(${glassOpacity * 10}px)`,
          background: "rgba(255, 255, 255, 0.05)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      {romanNumbers.map((num, i) => {
        const angle = (i / 12) * 2 * Math.PI; // radyan
        const x = Math.cos(angle) * (finalRadius - 30);
        const y = Math.sin(angle) * (finalRadius - 30);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `
      translate(${x}px, ${y}px)
      translate(-50%, -50%)
    `,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {num}
          </div>
        );
      })}
    </div>
  );
};

export default ClockFace;
