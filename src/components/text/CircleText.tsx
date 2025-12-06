import React from "react";

interface ArcTextProps {
  text: string;
  radius?: number;
  startAngle?: number;
  sweepAngle?: number;
  clockwise?: boolean;
}

const ArcText: React.FC<ArcTextProps> = ({
  text,
  radius = 120,
  startAngle = -90,
  sweepAngle = 180,
  clockwise = true,
}) => {
  const characters = text.split("");
  const direction = clockwise ? 1 : -1;

  return (
    <div
      style={{
        position: "relative",
        width: radius * 2,
        height: radius * 2,
      }}
    >
      {characters.map((char, i) => {
        const pct = i / (characters.length - 1 || 1);
        const angle = startAngle + direction * (pct * sweepAngle);

        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `
                rotate(${angle}deg)
                translate(${radius}px)
                rotate(${-angle}deg)
              `,
              transformOrigin: "0 0",
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

export default ArcText;
