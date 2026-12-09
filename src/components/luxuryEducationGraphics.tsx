// Graphics for /post/willHumanEducationBecomeALuxuryGood.
import { BLUE, Card, GOLD, TAN } from "@/components/essayFigures";

export const MitCost = () => {
  const tuition = 266880;
  const other = 104160;
  const pct = (tuition / (tuition + other)) * 100;
  const fmt = (n: number) => "$" + n.toLocaleString("en-US");
  return (
    <Card
      title="The cost of MIT"
      subtitle="Four-year sticker-price equivalents at the previously researched annual rates"
      note="Before financial aid; assumes unchanged annual prices. Source: MIT Student Financial Services."
    >
      <div className="mb-4 text-3xl font-semibold text-neutral-100">{fmt(tuition + other)}</div>
      <div className="flex h-8 overflow-hidden rounded-md">
        <div style={{ width: `${pct}%`, background: BLUE }} />
        <div style={{ width: `${100 - pct}%`, background: TAN }} />
      </div>
      <dl className="mt-4 space-y-2 text-neutral-200">
        {[
          ["Tuition", tuition, BLUE],
          ["Other attendance costs", other, TAN],
        ].map(([label, n, c]) => (
          <div key={label as string} className="flex items-center justify-between">
            <dt className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-full" style={{ background: c as string }} />
              {label}
            </dt>
            <dd className="font-semibold">{fmt(n as number)}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
};

export const IvyPlusEffects = () => {
  const rows: [string, string, number][] = [
    ["Top 1% earner", "1.5×", 1.5],
    ["Elite graduate school", "~2×", 2],
    ["Prestigious employer", "~3×", 3],
  ];
  return (
    <Card
      title="What elite university attendance changes"
      subtitle="Estimated relative likelihood compared with flagship public university attendance"
      note="Source: Chetty, Deming and Friedman. Approximate estimated effects for the population studied, not guarantees for individual students."
    >
      <div className="space-y-4">
        {rows.map(([label, value, x]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between text-neutral-200">
              <span>{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
            <div className="h-6 rounded-md" style={{ width: `${(x / 3) * 100}%`, background: BLUE }} />
          </div>
        ))}
      </div>
    </Card>
  );
};

const Network = ({ access }: { access: boolean }) => {
  const n = access ? 8 : 4;
  const r = access ? 118 : 95;
  const offset = access ? -Math.PI / 2 : -Math.PI / 4;
  const nodes = Array.from({ length: n }, (_, i) => {
    const a = offset + (i * 2 * Math.PI) / n;
    return [150 + r * Math.cos(a), 150 + r * Math.sin(a)];
  });
  const centre = access ? 30 : 46;
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[260px]" aria-hidden>
      {nodes.map(([x, y], i) => (
        <line key={i} x1={150} y1={150} x2={x} y2={y} stroke={access ? GOLD : "#6B6B6B"} strokeWidth={2} />
      ))}
      {!access && <circle cx={150} cy={150} r={centre + 14} fill="none" stroke="#3E4A63" strokeWidth={2} />}
      <circle cx={150} cy={150} r={centre} fill={BLUE} />
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={access ? 21 : 16} fill={access ? GOLD : "#9A9DA6"} />
      ))}
    </svg>
  );
};

export const IntelligenceVsAccess = () => (
  <Card title="Intelligence versus access" note="Conceptual illustration, not quantitative data.">
    <div className="grid gap-3 sm:grid-cols-2">
      {[
        ["Person A", "Exceptional intelligence", "Ordinary professional network", false],
        ["Person B", "Exceptional access", "Above-average intelligence", true],
      ].map(([who, strength, other, access]) => (
        <div key={who as string} className="flex flex-col rounded-xl bg-neutral-950 p-4">
          <span className="text-sm text-neutral-400">{who}</span>
          <span className="font-semibold text-neutral-100">{strength}</span>
          <div className="my-2 flex-1">
            <Network access={access as boolean} />
          </div>
          <span className="text-sm text-neutral-400">{other}</span>
        </div>
      ))}
    </div>
    <p className="!mb-0 mt-4 text-center text-neutral-100">Which advantage would you give your child?</p>
  </Card>
);
