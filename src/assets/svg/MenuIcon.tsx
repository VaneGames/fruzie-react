import * as React from "react";

interface CustomIconProps {
  size?: number;
  color?: string;
}

const MenuIcon: React.FC<CustomIconProps> = ({
  size = 24,
  color = "#000",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M5 7H19" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <path d="M5 12H19" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <path d="M5 17H19" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </svg>
);

export default MenuIcon;
