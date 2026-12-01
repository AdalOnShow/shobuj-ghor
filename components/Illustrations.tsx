// Decorative line drawings. No photos here: real photos come only from the team.
import type { CSSProperties } from "react";

/** Hoop-house ribs receding into the distance, drawn as light strokes behind the hero. */
export function HoopHouse({ className }: { className?: string }) {
  const ribs = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg className={className} viewBox="0 0 900 460" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        {ribs.map((i) => {
          const dx = i * 34;
          const dy = i * -14;
          const s = 1 - i * 0.045;
          const w = 520 * s;
          const x0 = 120 + dx;
          const base = 420 + dy;
          const top = base - 300 * s;
          return (
            <path
              key={i}
              d={`M${x0} ${base} C${x0} ${top - 40} ${x0 + w} ${top - 40} ${x0 + w} ${base}`}
              opacity={1 - i * 0.09}
            />
          );
        })}
        {/* Sunlight rays streaming down from above (drawn top to bottom so the
            dash flow runs downward). Purlins double as rays. */}
        <path className="hero-ray" d="M588 3 L 380 115" opacity="0.7" />
        <path className="hero-ray" d="M420 140 L 185 220" opacity="0.5" />
        <path className="hero-ray" d="M718 140 L 575 220" opacity="0.5" />
        <path className="hero-ray" d="M700 0 L 540 190" opacity="0.6" />
        <path className="hero-ray" d="M830 10 L 680 200" opacity="0.45" />
        {/* ground */}
        <path d="M40 420 H 880" opacity="0.6" />
        <path d="M120 420 L 392 308" opacity="0.4" />
        <path d="M640 420 L 794 308" opacity="0.4" />
      </g>
      {/* seedling rows — each sways gently, staggered */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
        {[200, 260, 320, 380, 440, 500, 560].map((x, i) => (
          <g key={x} transform={`translate(${x} 412)`}>
            <g className="seedling" style={{ "--d": `${i * 0.45}s` } as CSSProperties}>
              <path d="M0 0 V -18" />
              <path d="M0 -10 C -10 -12 -12 -20 -12 -22 C -4 -22 0 -16 0 -10" />
              <path d="M0 -14 C 9 -16 11 -24 11 -26 C 3 -26 0 -20 0 -14" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** How the greenhouse effect works: sunlight enters, heat stays inside. */
export function GreenhouseEffect({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 270"
      role="img"
      aria-labelledby="ge-title"
    >
      <title id="ge-title">
        Sunlight passes through the transparent roof and walls; the heat stays trapped inside.
      </title>
      {/* sun */}
      <g className="ge-sun" stroke="var(--sun)" strokeWidth="2" strokeLinecap="round">
        <circle cx="42" cy="38" r="16" fill="var(--sun)" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line
            key={a}
            x1="42"
            y1="12"
            x2="42"
            y2="6"
            transform={`rotate(${a} 42 38)`}
          />
        ))}
      </g>
      {/* sunlight rays entering — dashes flow from the sun into the house */}
      <g stroke="var(--sun)" strokeWidth="2.5" strokeLinecap="round" fill="var(--sun)">
        <line className="ge-ray" x1="66" y1="58" x2="148" y2="168" />
        <path d="M148 168 l-2 -11 l-8 6 z" />
        <line className="ge-ray" x1="78" y1="46" x2="214" y2="176" />
        <path d="M214 176 l-3 -11 l-7 7 z" />
      </g>
      {/* structure */}
      <path
        d="M60 226 V128 L180 64 L300 128 V226"
        fill="var(--glass-tint)"
        stroke="var(--green-700)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M180 64 V226 M60 128 H300" stroke="var(--green-700)" strokeWidth="1.25" opacity="0.45" />
      {/* trapped heat: rises, bounces off the roof, stays in */}
      <g className="ge-heat" stroke="var(--heat)" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 5">
        <path d="M112 206 C 104 186 120 172 112 150 L 120 134" />
        <path d="M250 206 C 242 186 258 172 250 150 L 242 134" />
        <path d="M136 132 C 160 112 200 112 224 132" />
      </g>
      <g fill="var(--heat)">
        <path d="M224 132 l-11 -1 l5 -8 z" />
      </g>
      {/* plants */}
      <g stroke="var(--green-600)" strokeWidth="2" fill="none" strokeLinecap="round">
        {[130, 180, 230].map((x, i) => (
          <g key={x} transform={`translate(${x} 226)`}>
            <g className="seedling" style={{ "--d": `${i * 0.5}s` } as CSSProperties}>
              <path d="M0 0 V -22" />
              <path d="M0 -12 C -12 -14 -14 -24 -14 -26 C -4 -26 0 -18 0 -12" fill="var(--green-600)" />
              <path d="M0 -16 C 11 -18 13 -28 13 -30 C 4 -30 0 -22 0 -16" fill="var(--green-600)" />
            </g>
          </g>
        ))}
      </g>
      <line x1="16" y1="226" x2="344" y2="226" stroke="var(--ink-soft)" strokeWidth="2" />
      {/* labels */}
      <g fontFamily="var(--font-body)" fontSize="14" fill="var(--ink)">
        <text x="80" y="30">Sunlight passes through</text>
        <text x="180" y="252" textAnchor="middle">Heat is trapped inside</text>
      </g>
    </svg>
  );
}
