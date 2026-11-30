const SEED_CENTERS = [14.25, 42.75, 71.25, 99.75, 128.25, 156.75, 185.25, 213.75];

export function SeedRow() {
  return (
    <>
      {SEED_CENTERS.map((cx, index) => (
        <ellipse key={cx} className="ink" cx={cx} cy={20} rx={13.5} ry={10} transform={`rotate(${index % 2 === 0 ? 25 : -25} ${cx} 20)`} />
      ))}
    </>
  );
}
