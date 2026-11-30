import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { INK_SWATCH_INDEX } from "./earth-palette";

const STROKES = "rect, circle, ellipse, path";

function requireElement<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Montage element not found: ${selector}`);
  }
  return element;
}

function findAll<T extends Element>(root: ParentNode, selector: string): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

function addBuildScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const finalScene = requireElement<HTMLElement>(root, '[data-scene="final"]');
  const blooms = findAll(finalScene, "[data-ink-bloom]");
  const inkMasks = findAll(finalScene, "[data-ink-mask]");

  timeline.addLabel("s1", 0);
  timeline.set(finalScene, { visibility: "visible" }, "s1");
  timeline.set(requireElement(finalScene, "[data-stage]"), { scale: 1 }, "s1");
  timeline.set([...blooms, ...inkMasks], { attr: { r: 0 } }, "s1");
  blooms.forEach((bloom, i) => {
    const at = 0.2 + i * 0.22;
    timeline.to(bloom, { attr: { r: 14 }, duration: 0.18, ease: "back.out(3)" }, `s1+=${at}`);
    timeline.to(bloom, { attr: { r: 260 }, duration: 2, ease: "power1.out" }, `s1+=${at + 0.18}`);
    timeline.fromTo(
      inkMasks[i],
      { attr: { r: 8 } },
      { attr: { r: 254 }, duration: 2, ease: "power1.out", immediateRender: false },
      `s1+=${at + 0.18}`,
    );
  });
}

function addSketchScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const fin = requireElement<HTMLElement>(root, '[data-scene="final"]');
  const sk = requireElement<HTMLElement>(root, '[data-scene="tiles-sketch"]');

  timeline.addLabel("s2", "s1+=6.0");
  timeline.set(sk, { visibility: "visible" }, "s2");
  timeline.fromTo(
    sk,
    { clipPath: "inset(100% 0% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power3.inOut" },
    "s2",
  );
  timeline.to(requireElement(fin, "[data-stage]"), { scale: 0.92, duration: 0.55, ease: "power3.inOut" }, "s2");
  timeline.fromTo(
    findAll(requireElement(sk, ".earth-card"), STROKES),
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: 0.7, ease: "power2.out", stagger: { amount: 0.35 } },
    "s2+=0.2",
  );
  timeline.set(fin, { visibility: "hidden" }, "s2+=0.55");
}

function addMosaicScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const sk = requireElement<HTMLElement>(root, '[data-scene="tiles-sketch"]');
  const mo = requireElement<HTMLElement>(root, '[data-scene="mosaic"]');

  timeline.addLabel("s3", "s2+=1.3");
  timeline.set(mo, { visibility: "visible" }, "s3");
  timeline.set(sk, { visibility: "hidden" }, "s3");
  timeline.fromTo(
    findAll(mo, "[data-tile]"),
    { scale: 0, rotation: -90, transformOrigin: "50% 50%" },
    {
      scale: 1,
      rotation: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
      stagger: { grid: [9, 6], from: "center", amount: 0.55 },
    },
    "s3",
  );
  timeline.fromTo(
    findAll(mo, "[data-glyph]"),
    { rotation: 0, transformOrigin: "50% 50%" },
    { rotation: 180, duration: 0.5, ease: "power2.inOut", stagger: { grid: [9, 6], from: "edges", amount: 0.4 } },
    "s3+=0.9",
  );
}

function addPhotoScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const mo = requireElement<HTMLElement>(root, '[data-scene="mosaic"]');
  const ph = requireElement<HTMLElement>(root, '[data-scene="photos"]');

  timeline.addLabel("s4", "s3+=1.8");
  timeline.set(ph, { visibility: "visible" }, "s4");
  timeline.fromTo(
    ph,
    { clipPath: "circle(0% at 50% 50%)" },
    { clipPath: "circle(75% at 50% 50%)", duration: 0.7, ease: "power3.inOut" },
    "s4",
  );
  timeline.fromTo(
    requireElement(ph, '[data-photo="cracked"]'),
    { scale: 1.3 },
    { scale: 1.05, duration: 1.6, ease: "power1.out" },
    "s4",
  );
  timeline.fromTo(
    requireElement(ph, '[data-photo="furrows"]'),
    { yPercent: 100, scale: 1.25 },
    { yPercent: 0, duration: 0.5, ease: "power3.inOut" },
    "s4+=0.75",
  );
  timeline.to(
    requireElement(ph, '[data-photo="furrows"]'),
    { scale: 1.05, duration: 1.2, ease: "power1.out" },
    "s4+=0.75",
  );
  timeline.set(mo, { visibility: "hidden" }, "s4+=0.7");
  timeline.fromTo(
    requireElement(ph, "[data-ring]"),
    { scale: 0, autoAlpha: 0 },
    { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)" },
    "s4+=1.15",
  );
  timeline.fromTo(
    requireElement(ph, "[data-chip]"),
    { scale: 0 },
    { scale: 1, duration: 0.3, ease: "back.out(2.5)" },
    "s4+=1.35",
  );
  timeline.to(requireElement(ph, "[data-ring]"), { autoAlpha: 0, duration: 0.2 }, "s4+=1.75");
  timeline.to(requireElement(ph, "[data-chip]"), { scale: 40, duration: 0.5, ease: "power3.in" }, "s4+=1.75");
}

function addCircleSketchScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const ph = requireElement<HTMLElement>(root, '[data-scene="photos"]');
  const cs = requireElement<HTMLElement>(root, '[data-scene="circle-sketch"]');

  timeline.addLabel("s5", "s4+=2.25");
  timeline.set(cs, { visibility: "visible" }, "s5");
  timeline.set(ph, { visibility: "hidden" }, "s5");
  timeline.fromTo(
    findAll(requireElement(cs, ".earth-card"), STROKES),
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: 0.6, ease: "power2.inOut", stagger: { amount: 0.4 } },
    "s5",
  );
}

function addCircleScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const cs = requireElement<HTMLElement>(root, '[data-scene="circle-sketch"]');
  const ci = requireElement<HTMLElement>(root, '[data-scene="circle"]');

  timeline.addLabel("s6", "s5+=1.1");
  timeline.set(ci, { visibility: "visible", xPercent: 0 }, "s6");
  timeline.fromTo(
    ci,
    { clipPath: "circle(0% at 50% 55%)" },
    { clipPath: "circle(80% at 50% 55%)", duration: 0.6, ease: "power2.inOut" },
    "s6",
  );
  timeline.fromTo(
    findAll(ci, "[data-tile]"),
    { scale: 0.4, autoAlpha: 0, transformOrigin: "50% 50%" },
    { scale: 1, autoAlpha: 1, duration: 0.9, ease: "elastic.out(1, 0.55)", stagger: 0.12 },
    "s6+=0.1",
  );
  timeline.fromTo(
    requireElement(ci, "[data-sun]"),
    { rotation: 0, transformOrigin: "50% 50%" },
    { rotation: 120, duration: 1.6, ease: "none" },
    "s6",
  );
  timeline.set(cs, { visibility: "hidden" }, "s6+=0.6");
}

function addFramedScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const ci = requireElement<HTMLElement>(root, '[data-scene="circle"]');
  const fr = requireElement<HTMLElement>(root, '[data-scene="framed"]');

  timeline.addLabel("s7", "s6+=1.5");
  timeline.set(fr, { visibility: "visible" }, "s7");
  timeline.fromTo(fr, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: "power3.inOut" }, "s7");
  timeline.to(ci, { xPercent: -35, duration: 0.6, ease: "power3.inOut" }, "s7");
  timeline.fromTo(
    findAll(fr, "[data-glyph]"),
    { scale: 0, transformOrigin: "50% 50%" },
    { scale: 1, duration: 0.3, ease: "back.out(3)", stagger: 0.012 },
    "s7+=0.35",
  );
  timeline.fromTo(
    findAll(fr, "[data-tile]"),
    { x: (i: number) => (i % 2 ? 60 : -60), autoAlpha: 0 },
    { x: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out", stagger: 0.12 },
    "s7+=0.45",
  );
  timeline.set(ci, { visibility: "hidden" }, "s7+=0.6");
}

function addPaletteScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const pa = requireElement<HTMLElement>(root, '[data-scene="palette"]');
  const sw = findAll<HTMLElement>(pa, "[data-swatch]");

  timeline.addLabel("s8", "s7+=1.6");
  timeline.set(pa, { visibility: "visible" }, "s8");
  timeline.fromTo(pa, { yPercent: -100 }, { yPercent: 0, duration: 0.5, ease: "power3.inOut" }, "s8");
  timeline.fromTo(
    sw,
    { scale: 0, rotation: -45 },
    { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(2.2)", stagger: { each: 0.05, from: "random" } },
    "s8+=0.3",
  );
  const pitch = () => {
    const a = sw[0].offsetLeft;
    const b = sw[1].offsetLeft;
    const c = sw[3].offsetTop;
    const d = sw[0].offsetTop;
    return { x: b - a, y: c - d };
  };
  const target = (i: number) => (i + 3) % 9;
  timeline.to(
    sw,
    {
      x: (i: number) => ((target(i) % 3) - (i % 3)) * pitch().x,
      y: (i: number) => (Math.floor(target(i) / 3) - Math.floor(i / 3)) * pitch().y,
      duration: 0.6,
      ease: "power3.inOut",
      stagger: 0.03,
    },
    "s8+=1.0",
  );
  timeline.to(
    sw.filter((_, i) => i !== INK_SWATCH_INDEX),
    { scale: 0, duration: 0.3, ease: "power2.in", stagger: 0.02 },
    "s8+=1.8",
  );
  timeline.to(sw[INK_SWATCH_INDEX], { scale: 30, duration: 0.55, ease: "power3.in" }, "s8+=2.0");
}

function addTypeScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const fr = requireElement<HTMLElement>(root, '[data-scene="framed"]');
  const pa = requireElement<HTMLElement>(root, '[data-scene="palette"]');
  const ty = requireElement<HTMLElement>(root, '[data-scene="type"]');
  const split = SplitText.create(requireElement(ty, "[data-word]"), {
    type: "chars",
    mask: "chars",
    aria: "hidden",
  });

  timeline.addLabel("s9", "s8+=2.55");
  timeline.set(ty, { visibility: "visible" }, "s9");
  timeline.set(fr, { visibility: "hidden" }, "s9");
  timeline.set(pa, { visibility: "hidden" }, "s9");
  timeline.fromTo(split.chars, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power4.out", stagger: 0.06 }, "s9");
  timeline.fromTo(
    findAll(ty, "[data-glyph]"),
    { scale: 0, rotation: -90, transformOrigin: "50% 50%" },
    { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(2.5)", stagger: 0.06 },
    "s9+=0.35",
  );
  timeline.to(
    split.chars,
    { scaleY: 1.25, transformOrigin: "50% 100%", duration: 0.18, ease: "power1.inOut", yoyo: true, repeat: 1, stagger: 0.05 },
    "s9+=0.75",
  );
  timeline.to(split.chars, { yPercent: -110, duration: 0.45, ease: "power3.in", stagger: 0.04 }, "s9+=1.4");
  timeline.to(findAll(ty, "[data-glyph]"), { scale: 0, duration: 0.3, ease: "power2.in", stagger: 0.04 }, "s9+=1.4");
}

function addPaleMosaicScene(timeline: gsap.core.Timeline, root: HTMLElement): void {
  const ty = requireElement<HTMLElement>(root, '[data-scene="type"]');
  const pm = requireElement<HTMLElement>(root, '[data-scene="pale-mosaic"]');

  timeline.addLabel("s10", "s9+=1.9");
  timeline.set(pm, { visibility: "visible", autoAlpha: 1 }, "s10");
  timeline.fromTo(
    pm,
    { clipPath: "polygon(0% 0%, 0% 0%, 0% 0%)" },
    { clipPath: "polygon(0% 0%, 220% 0%, 0% 220%)", duration: 0.6, ease: "power2.inOut" },
    "s10",
  );
  timeline.fromTo(
    findAll(pm, "[data-tile]"),
    { scale: 0.6, transformOrigin: "50% 50%" },
    { scale: 1, duration: 0.6, ease: "back.out(2)", stagger: { grid: [9, 6], from: "start", amount: 0.6 } },
    "s10+=0.1",
  );
  timeline.to(
    findAll(pm, "[data-glyph]"),
    {
      scale: 0.55,
      transformOrigin: "50% 50%",
      duration: 0.25,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut",
      stagger: { grid: [9, 6], from: "end", amount: 0.5 },
    },
    "s10+=0.7",
  );
  timeline.set(ty, { visibility: "hidden" }, "s10+=0.6");
  timeline.to(pm, { autoAlpha: 0, duration: 0.3, ease: "power1.in" }, "s10+=1.6");
  timeline.set(pm, { visibility: "hidden" }, "s10+=1.9");
  timeline.set({}, {}, "s10+=1.9");
}

export function buildMontageTimeline(root: HTMLElement): gsap.core.Timeline {
  const timeline = gsap.timeline({ repeat: -1, paused: true });
  addBuildScene(timeline, root);
  addSketchScene(timeline, root);
  addMosaicScene(timeline, root);
  addPhotoScene(timeline, root);
  addCircleSketchScene(timeline, root);
  addCircleScene(timeline, root);
  addFramedScene(timeline, root);
  addPaletteScene(timeline, root);
  addTypeScene(timeline, root);
  addPaleMosaicScene(timeline, root);
  return timeline;
}
