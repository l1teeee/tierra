import { preload } from "react-dom";
import { PencilFilter } from "@/components/earth-card/PencilFilter";
import { Montage } from "@/components/montage/Montage";
import { MontageScenes } from "@/components/montage/MontageScenes";

export default function Home() {
  preload("/textures/pencil-fill.jpg", { as: "image" });
  preload("/montage/earth-cracked.jpg", { as: "image" });
  preload("/montage/earth-furrows.jpg", { as: "image" });

  return (
    <main className="relative h-svh overflow-hidden">
      <h1 className="sr-only">Tierra</h1>
      <PencilFilter />
      <Montage label="Tierra: animación de una ilustración coloreada a mano que se dibuja, se colorea y se transforma en bocetos, mosaicos, fotos de tierra y su paleta">
        <MontageScenes />
      </Montage>
    </main>
  );
}
