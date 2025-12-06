import React from "react";

interface ClockFaceProps {
  radius?: number; // saat çapı
}

const ClockFace: React.FC<ClockFaceProps> = ({ radius = 200 }) => {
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
        // borderRadius: "50%",
        // border: "4px solid black",
      }}
    >
      {romanNumbers.map((num, i) => {
        const angle = (i / 12) * 360 - 90; // 12 noktayı daireye dağıt

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `
                rotate(${angle}deg)
                translate(${finalRadius - 40}px)
                rotate(${-angle}deg)
              `,
              transformOrigin: "0 0",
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
