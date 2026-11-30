import gsap from "gsap";

function requireElement<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Montage element not found: ${selector}`);
  }
  return element;
}

export function startIdleMotion(root: HTMLElement): () => void {
  const float = requireElement(root, "[data-float]");
  const tilt = requireElement(root, "[data-tilt]");
  const floatTween = gsap.to(float, {
    y: -6,
    rotation: 0.5,
    duration: 2.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return () => floatTween.kill();
  }
  gsap.set(tilt, { transformPerspective: 1200 });
  const rotateX = gsap.quickTo(tilt, "rotationX", { duration: 0.6, ease: "power3.out" });
  const rotateY = gsap.quickTo(tilt, "rotationY", { duration: 0.6, ease: "power3.out" });
  function handlePointerMove(event: PointerEvent) {
    rotateY((event.clientX / window.innerWidth - 0.5) * 12);
    rotateX((0.5 - event.clientY / window.innerHeight) * 12);
  }
  window.addEventListener("pointermove", handlePointerMove);
  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    floatTween.kill();
  };
}
