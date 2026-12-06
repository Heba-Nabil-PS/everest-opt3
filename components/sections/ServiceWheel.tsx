/**
 * The CoolCare services wheel (client amend C2): seven segments around the
 * CoolCare hub, alternating navy and cyan, numbered in service order. Item 1
 * sits just after twelve o'clock and the count runs clockwise in both reading
 * directions (it is a dial, not text). From md up each service is labelled
 * around the wheel; on phones the numbered list below the wheel carries the
 * names instead.
 */
export function ServiceWheel({
  items,
  centre,
}: {
  items: readonly { title: string; short: string }[];
  centre: string;
}) {
  const n = items.length;
  const size = 300;
  const c = size / 2;
  const outer = 140;
  const inner = 72;
  const step = (2 * Math.PI) / n;
  /* Segment i spans from -90° + i·step, so item 1 opens at twelve o'clock. */
  const start = (i: number) => -Math.PI / 2 + i * step;
  const point = (r: number, a: number) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;
  const segment = (i: number) => {
    const a0 = start(i);
    const a1 = start(i + 1);
    return `M ${point(outer, a0)} A ${outer} ${outer} 0 0 1 ${point(outer, a1)} L ${point(inner, a1)} A ${inner} ${inner} 0 0 0 ${point(inner, a0)} Z`;
  };

  return (
    <div className="relative mx-auto w-full max-w-[34rem] md:px-16">
      <div className="relative aspect-square" dir="ltr">
        <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-[12%] h-[76%] w-[76%]" aria-hidden="true">
          {items.map((item, i) => {
            const mid = start(i) + step / 2;
            const label = point((outer + inner) / 2, mid).split(" ");
            return (
              <g key={item.title}>
                <path
                  d={segment(i)}
                  fill={i % 2 === 0 ? "#23225b" : "#2cbae2"}
                  stroke="#0b0a1f"
                  strokeWidth={3}
                />
                <text
                  x={label[0]}
                  y={label[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={i % 2 === 0 ? "#ffffff" : "#0b0a1f"}
                  fontSize="20"
                  fontWeight="700"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
          <circle cx={c} cy={c} r={inner - 8} fill="#ffffff" stroke="#2cbae2" strokeWidth={2} />
          <text x={c} y={c} textAnchor="middle" dominantBaseline="central" fill="#23225b" fontSize="18" fontWeight="700">
            {centre}
          </text>
        </svg>

        {/* Labels around the dial, md and up. */}
        <ul className="hidden md:block">
          {items.map((item, i) => {
            const mid = start(i) + step / 2;
            const x = 50 + 47 * Math.cos(mid);
            const y = 50 + 47 * Math.sin(mid);
            const side = Math.cos(mid) > 0.25 ? "start" : Math.cos(mid) < -0.25 ? "end" : "center";
            return (
              <li
                key={item.title}
                className="absolute w-36"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: `translate(${side === "start" ? "-15%" : side === "end" ? "-85%" : "-50%"}, -50%)`,
                  textAlign: side === "start" ? "left" : side === "end" ? "right" : "center",
                }}
              >
                <span className="block text-sm leading-tight font-semibold text-white">{item.title}</span>
                <span className="mt-0.5 block text-xs leading-tight text-ink-inverse-muted">{item.short}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Phones: the same services as a numbered list. */}
      <ol className="mt-4 grid gap-2 sm:grid-cols-2 md:hidden">
        {items.map((item, i) => (
          <li key={item.title} className="flex items-start gap-3 text-sm">
            <span className="tabular grid h-6 w-6 shrink-0 place-items-center rounded-full bg-glacier-400 text-2xs font-bold text-navy-950">
              {i + 1}
            </span>
            <span>
              <span className="block font-semibold text-white">{item.title}</span>
              <span className="block text-xs text-ink-inverse-muted">{item.short}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
