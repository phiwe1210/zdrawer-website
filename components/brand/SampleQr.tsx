// An illustrative QR-style pattern. It is NOT a scannable code: it only shows where a
// customer's member QR or a shop's join QR will appear. The pattern is fixed so it
// renders the same on the server and in the browser.
const N = 21;

function cells() {
  const out: [number, number][] = [];
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && rand() > 0.52) out.push([x, y]);
  return out;
}

const DATA = cells();

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <>
      <rect x={x + 0.5} y={y + 0.5} width={6} height={6} rx={1.4} fill="none" stroke="currentColor" />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.8} />
    </>
  );
}

export default function SampleQr({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${N} ${N}`} role="img" aria-label="Sample QR code (illustration)">
      <g fill="currentColor">
        {DATA.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.25} />
        ))}
        <Finder x={0} y={0} />
        <Finder x={N - 7} y={0} />
        <Finder x={0} y={N - 7} />
      </g>
    </svg>
  );
}
