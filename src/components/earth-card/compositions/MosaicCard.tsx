import { Tile } from "../Tile";
import { Glyph, type GlyphCode } from "../Glyph";

const MOSAIC_ROWS = ["QMSSMQ", "LCAACL", "QPHHPQ", "SMCCMS", "ALQQLA", "SMCCMS", "QPHHPQ", "LCAACL", "QMSSMQ"];

const GLYPH_BY_LETTER: Record<string, GlyphCode> = {
  M: "mountain",
  S: "seed",
  A: "acorn",
  L: "leaf",
  H: "mushroom",
  C: "circle",
  Q: "quarter",
  P: "sprout",
};

export function MosaicCard() {
  return (
    <>
      <rect className="card-frame" x={0.6} y={0.6} width={358.8} height={538.8} />
      {MOSAIC_ROWS.map((row, r) =>
        Array.from(row).map((letter, c) => {
          const inkCell = (r + c) % 2 === 0;
          return (
            <Tile
              key={`${r}-${c}`}
              x={6 + c * 58}
              y={9 + r * 58}
              width={58}
              height={58}
              background={inkCell ? "ink" : "paper"}
            >
              <Glyph
                code={GLYPH_BY_LETTER[letter]}
                cx={29}
                cy={29}
                size={44}
                tone={inkCell ? "paper" : "ink"}
                flipX={c >= 3}
                flipY={r >= 5}
              />
            </Tile>
          );
        })
      )}
    </>
  );
}
