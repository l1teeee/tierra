"use client";

import "./montage.css";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { buildMontageTimeline } from "./montage-timeline";
import { startIdleMotion } from "./montage-idle";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, SplitText);

type MontageProps = {
  label: string;
  children: ReactNode;
};

export function Montage({ label, children }: MontageProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element) {
        throw new Error("Montage root is not mounted");
      }
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        buildMontageTimeline(element).play();
        return startIdleMotion(element);
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} role="img" aria-label={label} className="montage">
      {children}
    </div>
  );
}
