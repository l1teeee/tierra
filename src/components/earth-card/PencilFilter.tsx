export function PencilFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <filter id="earth-pencil" x={0} y={0} width={360} height={540} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={1} seed={2} result="fine" />
          <feDisplacementMap in="SourceGraphic" in2="fine" scale={1.2} xChannelSelector="R" yChannelSelector="G" result="base" />
          <feColorMatrix in="base" type="luminanceToAlpha" result="lum" />
          <feComponentTransfer in="lum" result="darkness"><feFuncA type="linear" slope={-1.6} intercept={1.45} /></feComponentTransfer>
          <feComposite in="darkness" in2="base" operator="in" result="inkMask" />
          <feImage href="/textures/pencil-fill.jpg" x={0} y={0} width={360} height={540} preserveAspectRatio="xMidYMid slice" result="texture" />
          <feComposite in="texture" in2="inkMask" operator="in" result="texturedInk" />
          <feMerge><feMergeNode in="base" /><feMergeNode in="texturedInk" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}
