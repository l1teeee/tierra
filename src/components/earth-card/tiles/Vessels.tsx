export function Vessels() {
  return (
    <>
      <path className="ink" d="M44 8 L80 8 L80 18 L72 22 L72 34 C110 44 118 92 108 124 C100 150 88 168 82 180 L42 180 C36 168 24 150 16 124 C6 92 14 44 52 34 L52 22 L44 18 Z" />
      <path className="ink-line" d="M72 26 C100 24 108 44 100 60" strokeWidth={6} strokeLinecap="round" />
      <path className="ink-line" d="M52 26 C24 24 16 44 24 60" strokeWidth={6} strokeLinecap="round" />
      <path className="paper-line" d="M12 78 L112 78" strokeWidth={3} />
      <path className="paper-line" d="M14 100 L24 88 L34 100 L44 88 L54 100 L64 88 L74 100 L84 88 L94 100 L104 88 L110 96" strokeWidth={4} strokeLinejoin="round" />
      <path className="paper-line" d="M12 110 L112 110" strokeWidth={3} />
      <path className="ink-line" d="M170 86 L170 38" strokeWidth={4} />
      <g transform="translate(152 52) rotate(30)"><path className="ink" d="M-20 0 Q0 -20 20 0 Q0 20 -20 0 Z" /></g>
      <g transform="translate(188 42) rotate(-30)"><path className="ink" d="M-20 0 Q0 -20 20 0 Q0 20 -20 0 Z" /></g>
      <rect className="ink" x={136} y={84} width={68} height={10} />
      <path className="ink" d="M146 94 L194 94 C220 104 226 132 214 154 C206 168 196 176 188 180 L152 180 C144 176 134 168 126 154 C114 132 120 104 146 94 Z" />
      <path className="paper-line" d="M124 120 L216 120" strokeWidth={3} />
      {[142, 156, 170, 184, 198].map((cx) => (
        <circle key={cx} className="paper" cx={cx} cy={138} r={4} />
      ))}
    </>
  );
}
