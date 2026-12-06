import { DOT_STEP, DOT_TOP_LAT, landRows } from "@/lib/data/world-dots";

/** Europe, Russia, North Africa and the Gulf, in dot units (see world-dots). */
const VIEW = { x: 72, y: 4, w: 56, h: 30 };
const toXY = (lon: number, lat: number) => ({ x: (lon + 180) / DOT_STEP, y: (DOT_TOP_LAT - lat) / DOT_STEP });

const dots = landRows.flatMap((row, y) =>
  y < VIEW.y || y > VIEW.y + VIEW.h
    ? []
    : row
        .split(",")
        .map(Number)
        .filter((x) => x >= VIEW.x && x <= VIEW.x + VIEW.w)
        .map((x) => ({ x, y })),
);

const markers = [
  { id: "cold", ...toXY(37.6, 55.75), color: "#2cbae2" }, // Moscow
  { id: "hot", ...toXY(46.7, 24.7), color: "#e0603a" }, // Riyadh
];

/**
 * The picture in the R&D "Designed for every market" card (mockup: a world
 * map of hot and cold markets): the dotted landmass from the cold north to the
 * Gulf, shaded from cyan to orange by latitude, with a marker in each climate.
 * Decorative: the figures beside it carry the meaning.
 */
export function ClimateMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="climate-shade" gradientUnits="userSpaceOnUse" x1="0" y1={VIEW.y} x2="0" y2={VIEW.y + VIEW.h}>
          <stop offset="0" stopColor="#2cbae2" />
          <stop offset="0.5" stopColor="#7c86b8" />
          <stop offset="1" stopColor="#e0603a" />
        </linearGradient>
      </defs>
      {dots.map((dot) => (
        <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={0.32} fill="url(#climate-shade)" />
      ))}
      {markers.map((marker) => (
        <g key={marker.id}>
          <circle cx={marker.x} cy={marker.y} r={1.9} fill={marker.color} opacity={0.18} />
          <circle cx={marker.x} cy={marker.y} r={1.1} fill={marker.color} opacity={0.35} />
          <circle cx={marker.x} cy={marker.y} r={0.6} fill={marker.color} stroke="#fff" strokeWidth={0.2} />
        </g>
      ))}
    </svg>
  );
}
