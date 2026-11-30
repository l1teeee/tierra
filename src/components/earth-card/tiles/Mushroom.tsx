export function Mushroom() {
  return (
    <>
      <path className="ink" d="M40 48 L70 48 L72 82 L38 82 Z" />
      <path className="ink" d="M6 50 C6 20 30 6 55 6 C80 6 104 20 104 50 Z" />
      <circle className="paper" cx={34} cy={30} r={6} />
      <circle className="paper" cx={58} cy={19} r={5} />
      <circle className="paper" cx={80} cy={33} r={6} />
    </>
  );
}
