import { Tile } from "../Tile";

function starPath(cx: number, cy: number, outerRadius: number, innerRadius: number, points: number): string {
  const vertices: string[] = [];
  for (let index = 0; index < points * 2; index++) {
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI * index) / points - Math.PI / 2;
    vertices.push(`${(cx + radius * Math.cos(angle)).toFixed(1)} ${(cy + radius * Math.sin(angle)).toFixed(1)}`);
  }
  return `M${vertices.join(" L")} Z`;
}

const SUN_PATH = starPath(85.5, 75, 62, 50, 18);
const FURROW_Y = [296, 312, 328, 344];

export function CircleCard() {
  return (
    <>
      <rect className="card-frame" x={0.6} y={0.6} width={358.8} height={538.8} />
      <Tile x={6} y={6} width={171} height={150} background="ink">
        <path data-sun="" className="paper" d={SUN_PATH} />
      </Tile>
      <Tile x={183} y={6} width={171} height={150} background="ink">
        <g transform="translate(85.5 75) rotate(25)">
          <ellipse className="paper" rx={40} ry={62} />
          <path className="ink-line" d="M0 -50 Q-12 0 0 50" strokeWidth={3} />
        </g>
      </Tile>
      <Tile x={6} y={162} width={348} height={372} background="paper">
        <circle className="ink" cx={174} cy={186} r={166} />
        <path className="paper-line" d="M10 200 C80 146 130 146 174 182 S270 230 338 168" strokeWidth={3.5} />
        <path className="paper-line" d="M10 252 C90 220 160 240 220 268 S300 288 338 258" strokeWidth={3.5} />
        {FURROW_Y.map((y) => (
          <path
            key={y}
            className="paper-line"
            d={`M0 ${y} C90 ${y - 12} 200 ${y + 12} 348 ${y}`}
            strokeWidth={3.5}
          />
        ))}
        <circle className="paper" cx={104} cy={128} r={24} />
        <rect className="paper" x={99} y={148} width={10} height={24} />
        <circle className="paper" cx={146} cy={138} r={16} />
        <rect className="paper" x={142} y={152} width={8} height={18} />
        <path className="paper" d="M226 196 L226 176 L246 160 L266 176 L266 196 Z" />
      </Tile>
    </>
  );
}
