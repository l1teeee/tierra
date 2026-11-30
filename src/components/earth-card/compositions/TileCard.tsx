import { Tile } from "../Tile";
import { Mountains } from "../tiles/Mountains";
import { Acorn } from "../tiles/Acorn";
import { Sprouts } from "../tiles/Sprouts";
import { Mushroom } from "../tiles/Mushroom";
import { Cairn } from "../tiles/Cairn";
import { Tree } from "../tiles/Tree";
import { Vessels } from "../tiles/Vessels";
import { SeedRow } from "../tiles/SeedRow";

export function TileCard() {
  return (
    <>
      <rect className="card-frame" x={0.6} y={0.6} width={358.8} height={538.8} />
      <Tile x={6} y={6} width={228} height={120} background="paper"><Mountains /></Tile>
      <Tile x={240} y={6} width={114} height={120} background="ink"><Acorn /></Tile>
      <Tile x={6} y={132} width={112} height={170} background="ink"><Sprouts /></Tile>
      <Tile x={124} y={132} width={110} height={82} background="paper"><Mushroom /></Tile>
      <Tile x={124} y={220} width={110} height={82} background="ink"><Cairn /></Tile>
      <Tile x={240} y={132} width={114} height={402} background="ink"><Tree /></Tile>
      <Tile x={6} y={308} width={228} height={180} background="paper"><Vessels /></Tile>
      <Tile x={6} y={494} width={228} height={40} background="paper"><SeedRow /></Tile>
    </>
  );
}
