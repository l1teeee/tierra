import { TileCard } from "@/components/earth-card/compositions/TileCard";

const INK_DROPS = [
  { x: 92, y: 84 },
  { x: 286, y: 64 },
  { x: 58, y: 262 },
  { x: 196, y: 214 },
  { x: 304, y: 318 },
  { x: 122, y: 420 },
  { x: 262, y: 486 },
];

export function InkRevealCard() {
  return (
    <svg viewBox="0 0 360 540" aria-hidden="true" className="earth-card">
      <defs>
        <filter id="montage-ink-edge" filterUnits="userSpaceOnUse" x={-40} y={-40} width={440} height={620}>
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={3} seed={8} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={34} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <mask id="montage-ink-mask" maskUnits="userSpaceOnUse" x={0} y={0} width={360} height={540}>
          <g filter="url(#montage-ink-edge)">
            {INK_DROPS.map((drop) => (
              <circle key={`${drop.x}-${drop.y}`} data-ink-mask="" className="ink-mask-fill" cx={drop.x} cy={drop.y} r={254} />
            ))}
          </g>
        </mask>
      </defs>
      <g filter="url(#montage-ink-edge)">
        {INK_DROPS.map((drop) => (
          <circle key={`${drop.x}-${drop.y}`} data-ink-bloom="" className="ink-bloom" cx={drop.x} cy={drop.y} r={260} />
        ))}
      </g>
      <g mask="url(#montage-ink-mask)">
        <g filter="url(#earth-pencil)">
          <TileCard />
        </g>
      </g>
    </svg>
  );
}
