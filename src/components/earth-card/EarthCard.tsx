import type { ReactNode } from "react";
import "./earth-card.css";

type EarthCardProps = {
  textured: boolean;
  children: ReactNode;
};

export function EarthCard({ textured, children }: EarthCardProps) {
  return (
    <svg viewBox="0 0 360 540" aria-hidden="true" className="earth-card">
      <g filter={textured ? "url(#earth-pencil)" : undefined}>{children}</g>
    </svg>
  );
}
