import type { ReactNode } from "react";

type TileProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  background: "ink" | "paper";
  children: ReactNode;
};

export function Tile({ x, y, width, height, background, children }: TileProps) {
  return (
    <g data-tile="">
      <svg x={x} y={y} width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <rect className={background} width={width} height={height} />
        <g data-content="">{children}</g>
        <rect className="ink-line" x={0.6} y={0.6} width={width - 1.2} height={height - 1.2} strokeWidth={1.2} />
      </svg>
    </g>
  );
}
