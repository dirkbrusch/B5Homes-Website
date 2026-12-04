import { CORRIDOR } from "@/data/area";

/** Schematic map of Woodruff Road with the house just south of the corridor. Not to scale. */
export function CorridorMap() {
  const W = 1000;
  const roadY = 150;
  const X = (x: number) => 40 + (x / 100) * (W - 80);
  const houseX = X(30);
  return (
    <figure className="w-full">
      <div className="no-scrollbar overflow-x-auto">
        <svg viewBox={`0 0 ${W} 330`} className="min-w-[760px]" role="img" aria-labelledby="corr-t corr-d">
          <title id="corr-t">Woodruff Road at a glance</title>
          <desc id="corr-d">Schematic map: shopping and grocery stops along Woodruff Road from I-385 in the west to Five Forks in the east; B5 Home sits about two minutes south of the corridor.</desc>
          <defs>
            <linearGradient id="road" x1="0" x2="1">
              <stop offset="0" stopColor="#fbf8f1" stopOpacity=".35" />
              <stop offset=".5" stopColor="#fbf8f1" stopOpacity=".9" />
              <stop offset="1" stopColor="#fbf8f1" stopOpacity=".35" />
            </linearGradient>
          </defs>
          {/* trees texture */}
          {Array.from({ length: 34 }).map((_, k) => (
            <circle key={k} cx={(k * 97) % W} cy={250 + ((k * 37) % 70)} r={6 + ((k * 13) % 9)} fill="#557055" opacity=".35" />
          ))}
          {/* road */}
          <rect x="20" y={roadY - 9} width={W - 40} height="18" rx="9" fill="url(#road)" />
          <line x1="30" x2={W - 30} y1={roadY} y2={roadY} stroke="#1f3a2c" strokeWidth="1.5" strokeDasharray="10 9" opacity=".7" />

          {/* connector to house */}
          <path d={`M ${houseX} ${roadY + 10} C ${houseX} ${roadY + 50}, ${houseX + 40} ${roadY + 60}, ${houseX + 40} ${roadY + 108}`} fill="none" stroke="#d9a43f" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
          <g transform={`translate(${houseX + 40} ${roadY + 128})`}>
            <circle r="26" fill="#a9472d" />
            <path d="M -11 3 L 0 -9 L 11 3 L 11 12 L -11 12 Z" fill="#fff" />
            <text x="40" y="-4" fontSize="17" fontWeight="700" fill="#fff" fontFamily="var(--font-display)">B5 Home</text>
            <text x="40" y="15" fontSize="12.5" fill="#fbf8f1" opacity=".8">≈ 2 min to Woodruff Road</text>
          </g>

          {CORRIDOR.map((c) => {
            const x = X(c.x);
            const up = c.above !== false;
            const y = up ? roadY - 46 : roadY + 46;
            const color = c.kind === "food" ? "#d9a43f" : c.kind === "shop" ? "#fbf8f1" : "#c9d3bf";
            return (
              <g key={c.label}>
                <line x1={x} x2={x} y1={roadY + (up ? -10 : 10)} y2={y + (up ? 10 : -10)} stroke={color} strokeWidth="1.5" opacity=".7" />
                <circle cx={x} cy={roadY} r={c.kind === "road" ? 5 : 7} fill={c.kind === "road" ? "#c9d3bf" : color} stroke="#1f3a2c" strokeWidth="2" />
                <text x={x} y={up ? y - 2 : y + 12} textAnchor="middle" fontSize="13" fontWeight="600" fill={color}>
                  {c.label}
                </text>
              </g>
            );
          })}
          <text x={W / 2} y="32" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="4" fill="#d9a43f">WOODRUFF ROAD · SC-146</text>
          <text x="40" y="32" fontSize="12" fill="#fbf8f1" opacity=".6">← West · downtown via I-385</text>
          <text x={W - 40} y="32" fontSize="12" fill="#fbf8f1" opacity=".6" textAnchor="end">East · Simpsonville →</text>
        </svg>
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/65">
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#fbf8f1]" /> Shopping</span>
        <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[var(--honey)]" /> Groceries</span>
        <span>Schematic, not to scale.</span>
      </figcaption>
    </figure>
  );
}
