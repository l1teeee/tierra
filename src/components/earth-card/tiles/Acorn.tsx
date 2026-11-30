export function Acorn() {
  return (
    <>
      <rect className="paper" x={54} y={8} width={6} height={10} rx={2} />
      <path className="paper" d="M27 46 C27 26 40 16 57 16 C74 16 87 26 87 46 Z" />
      <path className="paper" d="M34 50 L80 50 C80 72 70 86 57 90 C44 86 34 72 34 50 Z" />
      <rect className="paper" x={0} y={98} width={114} height={22} />
      <path className="ink-line" d="M0 98 L114 98" strokeWidth={1.2} />
      {[13, 35, 57, 79, 101].map((cx) => (
        <circle key={cx} className="ink" cx={cx} cy={109} r={10.5} />
      ))}
    </>
  );
}
