/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline SVG graphics and SVG groups require explicit ARIA roles. */
import { nodes } from "./data";

const core = { x: 453, y: 170 };
const extras = [
  [291, 126],
  [307, 145],
  [327, 121],
  [386, 122],
  [408, 146],
  [433, 152],
  [378, 200],
  [266, 185],
  [252, 244],
  [262, 266],
  [203, 262],
  [182, 277],
  [228, 287],
  [299, 266],
  [333, 274],
  [386, 298],
  [423, 271],
  [487, 250],
  [527, 228],
  [533, 181],
  [563, 142],
  [582, 122],
  [647, 130],
  [663, 157],
  [679, 189],
  [723, 237],
  [747, 256],
  [698, 263],
  [640, 251],
  [595, 269],
  [570, 244],
  [717, 274],
];
export function Topology({
  selected,
  onSelect,
  paused,
}: {
  selected: string | null;
  onSelect: (s: string) => void;
  paused: boolean;
}) {
  return (
    <svg
      className={"topology" + (paused ? " paused" : "")}
      viewBox="0 0 900 380"
      role="group"
      aria-label="Interactive network topology"
    >
      <defs>
        <radialGradient id="terrain">
          <stop stopColor="#154c48" stopOpacity=".72" />
          <stop offset=".7" stopColor="#11312f" stopOpacity=".36" />
          <stop offset="1" stopColor="#0b171c" stopOpacity=".08" />
        </radialGradient>
        <radialGradient id="glow">
          <stop stopColor="#a3ffee" stopOpacity=".72" />
          <stop offset=".22" stopColor="#46f6cb" stopOpacity=".48" />
          <stop offset="1" stopColor="#46f6cb" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="redGlow">
          <stop stopColor="#eb385f" stopOpacity=".24" />
          <stop offset="1" stopColor="#eb385f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="radar" x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#3fefc8" stopOpacity=".31" />
          <stop offset="1" stopColor="#3fefc8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#67f9db" stopOpacity=".86" />
          <stop offset="1" stopColor="#67f9db" stopOpacity="0" />
        </linearGradient>
        <clipPath id="landClip">
          <ellipse cx="451" cy="240" rx="327" ry="119" />
        </clipPath>
        <pattern id="squareGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#62bdb0" strokeOpacity=".14" strokeWidth=".8" />
        </pattern>
        <filter id="softGlow" x="-180%" y="-180%" width="460%" height="460%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g clipPath="url(#landClip)">
        <ellipse cx="451" cy="240" rx="327" ry="119" fill="url(#terrain)" />
        <rect
          x="-75"
          y="-50"
          width="760"
          height="650"
          transform="matrix(.88 .265 -.88 .265 424 60)"
          fill="url(#squareGrid)"
        />
        <path d="M451 240 119 251Q151 323 286 350Z" fill="url(#radar)" />
        <path d="M451 240 122 251" stroke="#80f7dc" strokeOpacity=".30" />
        {[56, 97, 148, 208, 268, 326].map((r) => (
          <ellipse
            key={r}
            cx="451"
            cy="240"
            rx={r}
            ry={r * 0.365}
            fill="none"
            stroke="#74d3bf"
            strokeOpacity={r === 326 ? 0.28 : 0.105}
            strokeDasharray={r % 2 ? "2 4" : undefined}
          />
        ))}
        <path
          d="M124 240H778M451 120V359"
          stroke="#70cabb"
          strokeOpacity=".24"
          strokeDasharray="3 7"
        />
        {Array.from({ length: 115 }, (_, i) => {
          const x = 126 + ((i * 127.21) % 650),
            y = 125 + ((i * 43.73) % 228);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 13 === 0 ? 1.3 : 0.58}
              fill={i % 9 === 0 ? "#d9c57b" : "#69d6bd"}
              opacity={0.12 + (i % 7) * 0.057}
            />
          );
        })}
      </g>
      <ellipse
        cx="451"
        cy="240"
        rx="327"
        ry="119"
        fill="none"
        stroke="#4e9b90"
        strokeOpacity=".18"
      />
      <g opacity=".64" fill="none" stroke="#428d82">
        <path
          d="M348 102 219 220 459 214 690 221 615 99 453 170 348 102M219 220 453 170 690 221M453 170l6 44 156-115M348 102l267-3"
          strokeOpacity=".52"
        />
        {extras.map(([x, y], i) => {
          const n = [...nodes, core].sort(
            (a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y),
          )[0]!;
          return (
            <path key={i} d={`M${n.x} ${n.y} ${x} ${y}`} strokeOpacity={0.2 + (i % 4) * 0.12} />
          );
        })}
      </g>
      {extras.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 4 === 0 ? 11 : 6} fill="url(#glow)" opacity=".56" />
          <path d={`M${x} ${y}v${-5 - (i % 8)}`} stroke="#5fb2a5" opacity=".23" />
          <circle
            cx={x}
            cy={y}
            r={i % 4 === 0 ? 2.2 : 1.35}
            fill={i % 9 === 0 ? "#eaba69" : "#76d9c7"}
            opacity={0.42 + (i % 5) * 0.1}
          />
        </g>
      ))}
      <g fill="none" className="attack-pulses">
        {[
          [423, 270, 84, 33],
          [630, 123, 69, 28],
          [266, 241, 35, 14],
        ].map(([x, y, rx, ry], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#redGlow)" />
            <ellipse
              className="radar-pulse"
              cx={x}
              cy={y}
              rx={rx * 0.73}
              ry={ry * 0.73}
              stroke="#fc5277"
              strokeOpacity=".53"
              style={{ animationDelay: `-${i * 1.2}s` }}
            />
            <ellipse
              cx={x}
              cy={y}
              rx={rx}
              ry={ry}
              stroke="#fc5277"
              strokeOpacity=".31"
              strokeDasharray="5 5"
            />
            <circle cx={x} cy={y} r="7" fill="url(#glow)" />
            <circle cx={x} cy={y} r="2.5" fill="#ff99ae" opacity=".83" filter="url(#softGlow)" />
          </g>
        ))}
        <path
          d="M266 241Q367 211 423 270M423 270Q505 168 630 123M630 123Q604 161 459 214"
          stroke="#ed5475"
          strokeOpacity=".48"
          strokeDasharray="4 6"
        />
        <path
          className="travel"
          d="M219 220 453 170 615 99M348 102 453 170 690 221"
          stroke="#91ffdf"
          strokeOpacity=".82"
          strokeWidth="1.6"
          strokeDasharray="5 125"
        />
      </g>
      <g transform={`translate(${core.x} ${core.y})`}>
        <circle r="57" fill="url(#glow)" opacity=".75" />
        <path d="M0 0V-81" stroke="url(#beam)" strokeWidth="1.2" />
        <ellipse rx="21" ry="9" cy="11" fill="none" stroke="#54f6d0" opacity=".41" />
        <path
          d="M0-19 12-3 0 13-12-3Z"
          fill="#39e5c0"
          fillOpacity=".27"
          stroke="#93ffea"
          filter="url(#softGlow)"
        />
        <path d="M0-18V12M-12-3l12 4 12-4" fill="none" stroke="#a2ffec" opacity=".8" />
        <circle r="2.5" cy="-3" fill="#d0fff5" />
      </g>
      <text x="472" y="148" className="svg-minor">
        EDGE FIREWALL
      </text>
      {nodes.map((n) => (
        <g
          className="svg-node"
          key={n.key}
          tabIndex={0}
          role="button"
          aria-pressed={selected === n.key}
          aria-label={`${n.key}: ${n.count} assets`}
          onClick={() => onSelect(n.key)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(n.key);
            }
          }}
        >
          <circle
            cx={n.x}
            cy={n.y}
            r="25"
            fill="url(#glow)"
            opacity={selected === n.key ? 1 : 0.68}
          />
          <path d={`M${n.x} ${n.y}v-30`} stroke="url(#beam)" />
          <ellipse
            cx={n.x}
            cy={n.y + 6}
            rx="14"
            ry="5"
            fill="none"
            stroke="#8effe8"
            strokeOpacity=".47"
          />
          <path
            d={`M${n.x} ${n.y - 7}l6 7-6 7-6-7z`}
            fill="#58f1d0"
            fillOpacity=".41"
            stroke="#86ffea"
            filter="url(#softGlow)"
          />
          <circle cx={n.x} cy={n.y} r="2" fill="#c3fff1" />
          <path
            d={`M${n.x} ${n.y - 5} ${n.labelX < n.x ? n.labelX + 85 : n.labelX} ${n.labelY + 10}`}
            fill="none"
            stroke={n.color === "pink" ? "#a64860" : "#418d83"}
            strokeOpacity=".57"
            strokeDasharray="2 3"
          />
          <rect
            x={n.labelX}
            y={n.labelY}
            width={n.name.length > 9 ? 107 : 84}
            height="34"
            rx="3"
            fill={selected === n.key ? "#163c37" : "#0a171c"}
            fillOpacity=".96"
            stroke={selected === n.key ? "#6cf8d5" : n.color === "pink" ? "#58323f" : "#244643"}
          />
          <path
            d={`M${n.labelX + 1} ${n.labelY + 5}v24`}
            stroke={n.color === "pink" ? "#fc557a" : "#67deca"}
            strokeOpacity=".72"
            strokeWidth="2"
          />
          <text x={n.labelX + 8} y={n.labelY + 14} className="svg-label">
            {n.name}
          </text>
          <text x={n.labelX + 8} y={n.labelY + 26} className={"svg-minor " + n.color}>
            {n.status === "Under attack" ? "● UNDER ATTACK" : `${n.count} ASSETS`}
          </text>
        </g>
      ))}
      <g className="map-markers">
        <path d="M46 318h32m-32-4v8m16-6v4m16-6v8" />
        <text x="46" y="334">
          10 KM
        </text>
        <path d="M837 290v-18l-4 6m4-6 4 6" />
        <text x="834" y="265">
          N
        </text>
      </g>
    </svg>
  );
}

export function Gauge({ score }: { score: number }) {
  const point = (a: number, r: number) => [
    90 + Math.cos((a * Math.PI) / 180) * r,
    86 + Math.sin((a * Math.PI) / 180) * r,
  ];
  const angle = 180 + score * 1.8,
    tip = point(angle, 62),
    tail = point(angle, 43);
  return (
    <svg
      className="gauge"
      viewBox="0 0 180 103"
      role="img"
      aria-label={`Risk score ${score} out of 100`}
    >
      <defs>
        <radialGradient id="gauge-bg">
          <stop stopColor="#f5b75a" stopOpacity=".23" />
          <stop offset="1" stopColor="#f5b75a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M12 86a78 78 0 0 1 156 0"
        fill="url(#gauge-bg)"
        stroke="#dfaf65"
        strokeOpacity=".10"
      />
      {Array.from({ length: 43 }, (_, i) => {
        const a = 180 + (i * 180) / 42,
          p = point(a, 66),
          q = point(a, i % 7 === 0 ? 48 : 51);
        return (
          <line
            key={i}
            x1={p[0]}
            y1={p[1]}
            x2={q[0]}
            y2={q[1]}
            stroke={
              i > score * 0.42 ? "#67523b" : i < 12 ? "#62d9b9" : i < 21 ? "#81bddb" : "#f8bc66"
            }
            strokeWidth={i % 7 === 0 ? 2.4 : 1.7}
            opacity={i > score * 0.42 ? 0.45 : 0.95}
          />
        );
      })}
      <line
        x1={tip[0]}
        y1={tip[1]}
        x2={tail[0]}
        y2={tail[1]}
        stroke="#fff0c7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text x="90" y="86" textAnchor="middle" className="gauge-value">
        {score}
      </text>
      <text x="90" y="101" textAnchor="middle" className="gauge-caption">
        RISK SCORE
      </text>
    </svg>
  );
}
export function SparkBars({ variant }: { variant: "teal" | "pink" }) {
  const vals =
    variant === "teal"
      ? [
          39, 38, 43, 42, 44, 51, 59, 56, 65, 69, 63, 72, 77, 82, 89, 85, 88, 77, 69, 76, 69, 73,
          84, 81, 89, 93,
        ]
      : [
          8, 30, 16, 10, 16, 9, 30, 24, 19, 39, 29, 12, 51, 37, 44, 75, 27, 20, 48, 26, 14, 41, 31,
          15, 48, 61,
        ];
  return (
    <div className={"spark " + variant} aria-hidden="true">
      {vals.map((v, i) => (
        <i key={i} style={{ height: v + "%", opacity: 0.29 + i * 0.025 }} />
      ))}
    </div>
  );
}

const blocks = [
  {
    name: "Cloud",
    x: 494,
    y: 130,
    c: "#ee627b",
    coords: [
      [0, 0, 30],
      [45, 10, 52],
      [85, 3, 25],
      [101, 29, 37],
      [-6, 36, 21],
    ],
  },
  {
    name: "DMZ",
    x: 265,
    y: 202,
    c: "#e8b455",
    coords: [
      [0, 0, 65],
      [39, 1, 103],
      [79, 4, 84],
      [13, 39, 82],
      [52, 40, 58],
      [91, 41, 70],
      [52, 76, 57],
    ],
  },
  {
    name: "Data center",
    x: 383,
    y: 286,
    c: "#5bd0ba",
    coords: [
      [0, 0, 78],
      [40, 0, 109],
      [80, 0, 89],
      [17, 38, 67],
      [57, 39, 82],
      [97, 42, 66],
      [117, 4, 59],
    ],
  },
  {
    name: "Office",
    x: 142,
    y: 289,
    c: "#6ac5c5",
    coords: [
      [0, 0, 28],
      [40, 0, 48],
      [80, 0, 36],
      [12, 36, 33],
      [52, 38, 49],
      [92, 42, 29],
    ],
  },
  {
    name: "Warehouse OT",
    x: 265,
    y: 360,
    c: "#a6a87d",
    coords: [
      [0, 0, 46],
      [44, 0, 42],
      [88, 0, 49],
      [20, 38, 29],
      [64, 38, 39],
      [103, 38, 27],
    ],
  },
];
export function Exposure({
  active,
  select,
}: {
  active: string | null;
  select: (v: string) => void;
}) {
  return (
    <svg
      className="exposure-svg"
      viewBox="0 0 690 480"
      aria-label="Asset exposure map"
      role="group"
    >
      <defs>
        <radialGradient id="expo">
          <stop stopColor="#1a4b47" stopOpacity=".46" />
          <stop offset="1" stopColor="#122323" stopOpacity="0" />
        </radialGradient>
        <pattern id="expoGrid" width="21" height="21" patternUnits="userSpaceOnUse">
          <path d="M21 0H0V21" fill="none" stroke="#569b91" strokeOpacity=".21" />
        </pattern>
        <clipPath id="expoClip">
          <ellipse cx="344" cy="251" rx="316" ry="200" />
        </clipPath>
      </defs>
      <ellipse cx="344" cy="251" rx="316" ry="200" fill="url(#expo)" />
      <g clipPath="url(#expoClip)">
        <rect
          x="-170"
          y="-150"
          width="780"
          height="800"
          transform="matrix(.86 .46 -.86 .46 348 22)"
          fill="url(#expoGrid)"
          opacity=".5"
        />
      </g>
      <path
        d="M160 313 312 223 535 154M314 222 434 303 317 383"
        stroke="#4eb5a4"
        strokeOpacity=".48"
        strokeDasharray="4 5"
        fill="none"
      />
      {blocks.map((b) => (
        <g
          key={b.name}
          className="svg-node"
          role="button"
          tabIndex={0}
          aria-pressed={active === b.name}
          aria-label={b.name}
          onClick={() => select(b.name)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              select(b.name);
            }
          }}
          transform={`translate(${b.x} ${b.y})`}
        >
          <path
            d="M-72 18 24-36 162 31 65 87Z"
            fill={active === b.name ? "#1c4d48" : "#0e2327"}
            fillOpacity=".87"
            stroke={active === b.name ? "#69f6da" : "#418f84"}
          />
          <path
            d="M-63 19 24-29 152 31 65 81Z"
            fill="none"
            stroke="#38736d"
            strokeDasharray="3 4"
          />
          {[...b.coords]
            .sort((a, c) => a[1]! - c[1]!)
            .map(([x = 0, y = 0, h = 0], i) => (
              <g key={i} transform={`translate(${x - y * 0.65} ${y + x * 0.19})`}>
                <path d={`M-16 ${-h} 0 ${-h + 8} 0 8-16 0Z`} fill="#1d393c" />
                <path d={`M0 ${-h + 8} 16 ${-h}V0L0 8Z`} fill="#142a30" />
                <path
                  d={`M-16 ${-h} 0 ${-h - 8} 16 ${-h} 0 ${-h + 8}Z`}
                  fill={i % 5 === 3 ? "#f76686" : b.c}
                  fillOpacity=".83"
                />
                {Array.from({ length: Math.floor(h / 12) - 1 }, (_, j) => (
                  <path
                    key={j}
                    d={`M-13 ${-h + 10 + j * 11}l10 5`}
                    stroke={b.c}
                    strokeWidth="2.8"
                    opacity={0.88 - j * 0.064}
                  />
                ))}
                {i % 2 === 1 && (
                  <>
                    <path d={`M0 ${-h - 3}v-25`} stroke={b.c} strokeOpacity=".63" />
                    <circle cx="0" cy={-h - 28} r="2" fill={b.c} />
                  </>
                )}
              </g>
            ))}
          <text transform="translate(-46 32) rotate(26)" className="svg-label">
            {b.name.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}
