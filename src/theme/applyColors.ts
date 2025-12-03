import { Colors } from "./colors";

export function applyColors() {
  const root = document.documentElement;

  Object.entries(Colors).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
}
