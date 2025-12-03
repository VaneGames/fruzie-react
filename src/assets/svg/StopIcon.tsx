import * as React from "react";

interface StopIconProps {
  size?: number;
  color?: string;
}

const StopIcon: React.FC<StopIconProps> = ({
  size = 24,
  color = "#222222",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <rect
      x={6}
      y={5}
      width={4}
      height={14}
      rx={1}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <rect
      x={14}
      y={5}
      width={4}
      height={14}
      rx={1}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </svg>
);

export default StopIcon;
