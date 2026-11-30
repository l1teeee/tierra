import type { ReactNode } from "react";
import { EarthCard } from "@/components/earth-card/EarthCard";
import { Glyph, type GlyphCode } from "@/components/earth-card/Glyph";
import { CircleCard } from "@/components/earth-card/compositions/CircleCard";
import { FramedCard } from "@/components/earth-card/compositions/FramedCard";
import { MosaicCard } from "@/components/earth-card/compositions/MosaicCard";
import { TileCard } from "@/components/earth-card/compositions/TileCard";
import { InkRevealCard } from "./InkRevealCard";
import { EARTH_PALETTE } from "./earth-palette";

const TYPE_GLYPHS: GlyphCode[] = ["mountain", "seed", "acorn", "leaf", "mushroom", "sprout"];

function CardStage({ children }: { children: ReactNode }) {
  return (
    <div className="montage-stage">
      <div className="montage-card">{children}</div>
    </div>
  );
}

export function MontageScenes() {
  return (
    <>
      <section className="montage-scene treatment-print" data-scene="final">
        <div className="montage-stage">
          <div className="montage-card" data-stage="">
            <div data-float="">
              <div data-tilt="" className="montage-stack">
                <InkRevealCard />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="montage-scene treatment-sketch" data-scene="tiles-sketch">
        <CardStage>
          <EarthCard textured={false}>
            <TileCard />
          </EarthCard>
        </CardStage>
      </section>
      <section className="montage-scene treatment-print" data-scene="mosaic">
        <CardStage>
          <EarthCard textured={false}>
            <MosaicCard />
          </EarthCard>
        </CardStage>
      </section>
      <section className="montage-scene" data-scene="photos">
        <div
          className="montage-photo"
          data-photo="cracked"
          style={{ backgroundImage: "url(/montage/earth-cracked.jpg)" }}
        />
        <div
          className="montage-photo"
          data-photo="furrows"
          style={{ backgroundImage: "url(/montage/earth-furrows.jpg)" }}
        />
        <div className="montage-picker">
          <div className="montage-ring" data-ring="" />
          <div className="montage-chip" data-chip="" />
        </div>
      </section>
      <section className="montage-scene treatment-sketch" data-scene="circle-sketch">
        <CardStage>
          <EarthCard textured={false}>
            <CircleCard />
          </EarthCard>
        </CardStage>
      </section>
      <section className="montage-scene treatment-print" data-scene="circle">
        <CardStage>
          <EarthCard textured={false}>
            <CircleCard />
          </EarthCard>
        </CardStage>
      </section>
      <section className="montage-scene treatment-print" data-scene="framed">
        <CardStage>
          <EarthCard textured={false}>
            <FramedCard />
          </EarthCard>
        </CardStage>
      </section>
      <section className="montage-scene treatment-print" data-scene="palette">
        <ul className="montage-palette">
          {EARTH_PALETTE.map((hex) => (
            <li key={hex} data-swatch="" style={{ backgroundColor: hex }} />
          ))}
        </ul>
      </section>
      <section className="montage-scene treatment-sketch" data-scene="type">
        <div className="montage-type">
          <p className="montage-word" data-word="">
            TIERRA
          </p>
          <svg className="montage-glyphs" viewBox="0 0 300 50" aria-hidden="true">
            {TYPE_GLYPHS.map((code, index) => (
              <Glyph key={code} code={code} cx={25 + index * 50} cy={25} size={36} tone="paper" />
            ))}
          </svg>
        </div>
      </section>
      <section className="montage-scene treatment-pale" data-scene="pale-mosaic">
        <CardStage>
          <EarthCard textured={false}>
            <MosaicCard />
          </EarthCard>
        </CardStage>
      </section>
    </>
  );
}
