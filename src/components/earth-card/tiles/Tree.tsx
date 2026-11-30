export function Tree() {
  return (
    <>
      <path className="paper" d="M49 180 L65 180 L68 202 L46 202 Z" />
      <path className="paper" d="M57 8 C100 48 106 140 57 188 C8 140 14 48 57 8 Z" />
      <path className="ink-line" d="M57 34 L57 188" strokeWidth={3} />
      <path className="ink-line" d="M57 66 L37 46 M57 66 L77 46" strokeWidth={3} strokeLinecap="round" />
      <path className="ink-line" d="M57 96 L30 70 M57 96 L84 70" strokeWidth={3} strokeLinecap="round" />
      <path className="ink-line" d="M57 126 L28 100 M57 126 L86 100" strokeWidth={3} strokeLinecap="round" />
      <path className="ink-line" d="M57 156 L32 132 M57 156 L82 132" strokeWidth={3} strokeLinecap="round" />
      <path className="paper-line" d="M0 202 L114 202" strokeWidth={4} />
      <path className="paper-line" d="M0 211 L114 211" strokeWidth={2.5} />
      <g strokeLinecap="round">
        <path className="paper-line" d="M57 218 L57 380" strokeWidth={12} />
        <path className="paper-line" d="M57 224 Q32 242 16 292" strokeWidth={9} />
        <path className="paper-line" d="M57 224 Q82 242 98 292" strokeWidth={9} />
        <path className="paper-line" d="M57 266 Q28 312 20 372" strokeWidth={6} />
        <path className="paper-line" d="M57 266 Q86 312 94 372" strokeWidth={6} />
        <path className="paper-line" d="M22 276 Q8 302 8 326" strokeWidth={4} />
        <path className="paper-line" d="M92 276 Q106 302 106 326" strokeWidth={4} />
        <path className="paper-line" d="M57 322 Q44 352 40 390" strokeWidth={4} />
        <path className="paper-line" d="M57 322 Q70 352 74 390" strokeWidth={4} />
      </g>
      <ellipse className="paper" cx={14} cy={232} rx={6} ry={4} />
      <ellipse className="paper" cx={100} cy={232} rx={6} ry={4} />
      <ellipse className="paper" cx={12} cy={390} rx={7} ry={5} />
      <ellipse className="paper" cx={102} cy={388} rx={7} ry={5} />
    </>
  );
}
