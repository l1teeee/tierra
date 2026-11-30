import { Tile } from "../Tile";
import { Glyph } from "../Glyph";

const BORDER_CELLS: { x: number; y: number }[] = [];
for (let i = 0; i <= 11; i++) {
  BORDER_CELLS.push({ x: 6 + i * 29, y: 9 });
}
for (let j = 1; j <= 16; j++) {
  BORDER_CELLS.push({ x: 6 + 11 * 29, y: 9 + j * 29 });
}
for (let i = 11; i >= 0; i--) {
  BORDER_CELLS.push({ x: 6 + i * 29, y: 9 + 17 * 29 });
}
for (let j = 16; j >= 1; j--) {
  BORDER_CELLS.push({ x: 6, y: 9 + j * 29 });
}

const FURROW_Y = [88, 99, 110, 121, 132, 143];

export function FramedCard() {
  return (
    <>
      <rect className="card-frame" x={0.6} y={0.6} width={358.8} height={538.8} />
      <rect className="paper" x={6} y={9} width={348} height={522} />
      {BORDER_CELLS.map(({ x, y }) => (
        <Glyph
          key={`${x}-${y}`}
          code="seed"
          cx={x + 14.5}
          cy={y + 14.5}
          size={24}
          tone="ink"
          flipX={Math.floor((x + y) / 29) % 2 === 1}
        />
      ))}
      <rect className="ink-line" x={6.6} y={9.6} width={346.8} height={520.8} strokeWidth={1.2} />
      <Tile x={35} y={38} width={290} height={150} background="ink">
        <g transform="translate(90 88) rotate(35)">
          <path className="paper" d="M-70 0 Q0 -46 70 0 Q0 46 -70 0 Z" />
          <path className="ink-line" d="M-58 0 L58 0" strokeWidth={2.5} />
        </g>
        <g transform="translate(200 88) rotate(-35)">
          <path className="paper" d="M-70 0 Q0 -46 70 0 Q0 46 -70 0 Z" />
          <path className="ink-line" d="M-58 0 L58 0" strokeWidth={2.5} />
        </g>
        <circle className="paper" cx={145} cy={34} r={20} />
      </Tile>
      <Tile x={35} y={194} width={290} height={150} background="paper">
        <circle className="ink" cx={232} cy={40} r={20} />
        <path className="ink-line" d="M0 96 C50 46 100 46 150 84 S240 122 290 64" strokeWidth={2.5} />
        <path className="ink-line" d="M0 122 C60 94 120 102 170 124 S250 140 290 112" strokeWidth={2.5} />
        <path className="ink" d="M0 150 L0 138 C70 114 140 120 200 138 S270 150 290 140 L290 150 Z" />
        <circle className="ink" cx={88} cy={50} r={13} />
        <rect className="ink" x={85} y={60} width={6} height={12} />
        <circle className="ink" cx={118} cy={56} r={10} />
        <rect className="ink" x={115.5} y={64} width={5} height={10} />
      </Tile>
      <Tile x={35} y={350} width={290} height={152} background="ink">
        {FURROW_Y.map((y) => (
          <path
            key={y}
            className="paper-line"
            strokeWidth={4}
            d={`M-4 ${y} C60 ${y - 10} 120 ${y + 10} 180 ${y} S260 ${y - 10} 296 ${y}`}
          />
        ))}
        <path className="paper-line" d="M145 78 L145 26" strokeWidth={5} />
        <path className="paper" d="M145 52 Q104 56 92 16 Q136 12 145 52 Z" />
        <path className="paper" d="M145 40 Q186 44 198 4 Q154 0 145 40 Z" />
      </Tile>
    </>
  );
}
