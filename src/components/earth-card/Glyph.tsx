export type GlyphCode = "mountain" | "seed" | "acorn" | "leaf" | "mushroom" | "circle" | "quarter" | "sprout";

type GlyphProps = {
  code: GlyphCode;
  cx: number;
  cy: number;
  size: number;
  tone: "ink" | "paper";
  flipX?: boolean;
  flipY?: boolean;
};

function GlyphShape({ code, tone }: { code: GlyphCode; tone: "ink" | "paper" }) {
  switch (code) {
    case "mountain":
      return <path className={tone} d="M2 28 L15 3 L28 28 Z" />;
    case "seed":
      return <ellipse className={tone} cx={15} cy={15} rx={12} ry={7.5} transform="rotate(-35 15 15)" />;
    case "acorn":
      return (
        <>
          <rect className={tone} x={13.5} y={1.5} width={3} height={4} />
          <path className={tone} d="M5 13 C5 7 9.5 4 15 4 C20.5 4 25 7 25 13 Z" />
          <path className={tone} d="M8 15 L22 15 C22 22 18.5 27 15 28 C11.5 27 8 22 8 15 Z" />
        </>
      );
    case "leaf":
      return <path className={tone} d="M3 27 Q3 3 27 3 Q27 27 3 27 Z" />;
    case "mushroom":
      return (
        <>
          <path className={tone} d="M2 17 C2 8 8 3 15 3 C22 3 28 8 28 17 Z" />
          <path className={tone} d="M11 17 L19 17 L20 28 L10 28 Z" />
        </>
      );
    case "circle":
      return <circle className={tone} cx={15} cy={15} r={11} />;
    case "quarter":
      return <path className={tone} d="M2 2 L28 2 A26 26 0 0 1 2 28 Z" />;
    case "sprout":
      return (
        <>
          <path className={tone} d="M14 28 L14 15 L16 15 L16 28 Z" />
          <path className={tone} d="M15 16 Q4 16 3 5 Q14 5 15 16 Z" />
          <path className={tone} d="M15 14 Q26 14 27 3 Q16 3 15 14 Z" />
        </>
      );
  }
}

export function Glyph({ code, cx, cy, size, tone, flipX = false, flipY = false }: GlyphProps) {
  const sx = ((flipX ? -1 : 1) * size) / 30;
  const sy = ((flipY ? -1 : 1) * size) / 30;
  return (
    <g data-glyph="">
      <g transform={`translate(${cx} ${cy}) scale(${sx} ${sy}) translate(-15 -15)`}>
        <GlyphShape code={code} tone={tone} />
      </g>
    </g>
  );
}
