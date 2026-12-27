export type ArtKind = 'python' | 'jarvis' | 'elements' | 'ganjifeh';

/**
 * Pure SVG conceptual compositions for each project — explicitly abstract
 * diagrams and archival geometry, NOT fake product screenshots.
 */
export function ProjectArtwork({ kind }: { kind: ArtKind }) {
  if (kind === 'python') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-paper text-ink">
        <svg viewBox="0 0 800 540" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <pattern id="py-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D8D7D0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="540" fill="url(#py-grid)" />

          {/* Left large typographic anchor */}
          <text
            x="56"
            y="168"
            fontFamily="Inter Tight, sans-serif"
            fontWeight="700"
            fontSize="128"
            letterSpacing="-6"
            fill="#0B0B0D"
          >
            PY
          </text>
          <text x="58" y="202" fontFamily="IBM Plex Mono, monospace" fontSize="13" letterSpacing="2.5" fill="#55555D">
            LOGIC / ALGORITHMS
          </text>

          {/* Logic flow diagram: input -> branch diamond -> parallel test lanes */}
          <g className="art-layer-a" style={{ transition: 'transform .8s cubic-bezier(.2,.8,.2,1)' }}>
            <rect x="64" y="270" width="120" height="54" fill="#0B0B0D" />
            <text x="124" y="302" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="15" fill="#F3F3F0">
              INPUT
            </text>
            <line x1="184" y1="297" x2="262" y2="297" stroke="#0B0B0D" strokeWidth="4" />

            {/* Decision diamond */}
            <polygon points="322,238 382,297 322,356 262,297" fill="#F3F3F0" stroke="#0B0B0D" strokeWidth="5" />
            <text x="322" y="303" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="16" fontWeight="bold" fill="#0B0B0D">
              IF
            </text>

            {/* Branch lines */}
            <path d="M382 297 L442 297 L442 224 L512 224" fill="none" stroke="#0B0B0D" strokeWidth="4" />
            <path d="M382 297 L512 297" fill="none" stroke="#4D7CFE" strokeWidth="5" className="art-signal-line" />
            <path d="M382 297 L442 297 L442 372 L512 372" fill="none" stroke="#0B0B0D" strokeWidth="4" />

            <circle cx="480" cy="224" r="6" fill="#0B0B0D" />
            <circle cx="470" cy="297" r="6" fill="#4D7CFE" className="art-pulse-dot" />
            <circle cx="480" cy="372" r="6" fill="#0B0B0D" />

            {/* Test result bars */}
            <g>
              <rect x="512" y="198" width="190" height="52" fill="#FFFFFF" stroke="#0B0B0D" strokeWidth="2.5" />
              <rect x="512" y="198" width="42" height="52" fill="#0B0B0D" />
              <text x="533" y="229" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="15" fill="#F3F3F0">01</text>
              <text x="572" y="229" fontFamily="IBM Plex Mono, monospace" fontSize="14" fill="#0B0B0D">FUNCTION</text>

              <rect x="512" y="271" width="190" height="52" fill="#0B0B0D" />
              <text x="584" y="302" fontFamily="IBM Plex Mono, monospace" fontSize="14" fill="#F3F3F0">ALGORITHM</text>

              <rect x="512" y="346" width="150" height="52" fill="#FFFFFF" stroke="#0B0B0D" strokeWidth="2.5" />
              <text x="534" y="377" fontFamily="IBM Plex Mono, monospace" fontSize="14" fill="#0B0B0D">ASSERT</text>
            </g>
          </g>

          {/* Bottom index strip */}
          <line x1="56" y1="470" x2="744" y2="470" stroke="#0B0B0D" strokeWidth="1.5" />
          <text x="56" y="502" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="2" fill="#44444B">
            CS50P — HARVARD UNIVERSITY
          </text>
          <text x="568" y="502" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="2" fill="#44444B">
            9 PROBLEM SETS
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'jarvis') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-surface text-paper">
        <svg viewBox="0 0 600 680" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <pattern id="jv-grid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#F3F3F0" strokeOpacity="0.04" />
            </pattern>
          </defs>
          <rect width="600" height="680" fill="url(#jv-grid)" />

          {/* Orbital rings */}
          <g className="art-layer-a origin-center" style={{ transformOrigin: '300px 320px', transition: 'transform 1.2s cubic-bezier(.2,.8,.2,1)' }}>
            <circle cx="300" cy="320" r="196" fill="none" stroke="#F3F3F0" strokeOpacity="0.1" strokeWidth="1" />
            <circle cx="300" cy="320" r="150" fill="none" stroke="#F3F3F0" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="6 8" />
            <circle cx="300" cy="320" r="104" fill="none" stroke="#4D7CFE" strokeOpacity="0.55" strokeWidth="1.4" />
            <line x1="300" y1="96" x2="300" y2="544" stroke="#F3F3F0" strokeOpacity="0.12" />
            <line x1="76" y1="320" x2="524" y2="320" stroke="#F3F3F0" strokeOpacity="0.12" />
          </g>

          {/* Node network */}
          <g stroke="#F3F3F0" strokeOpacity="0.3" strokeWidth="1.2">
            <line x1="300" y1="320" x2="196" y2="230" />
            <line x1="300" y1="320" x2="420" y2="236" />
            <line x1="300" y1="320" x2="448" y2="390" />
            <line x1="300" y1="320" x2="164" y2="404" />
            <line x1="196" y1="230" x2="420" y2="236" stroke="#4D7CFE" strokeOpacity="0.65" />
          </g>

          {[
            [196, 230],
            [420, 236],
            [448, 390],
            [164, 404],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 11} y={y - 11} width="22" height="22" fill="#141418" stroke="#F3F3F0" strokeWidth="1.5" />
              <rect x={x - 3} y={y - 3} width="6" height="6" fill={i % 2 === 0 ? '#4D7CFE' : '#F3F3F0'} />
            </g>
          ))}

          {/* Central triangular aperture — architecture not generic orb */}
          <polygon points="300,244 372,372 228,372" fill="none" stroke="#F3F3F0" strokeWidth="3" className="art-core-tri" />
          <polygon points="300,282 336,348 264,348" fill="#4D7CFE" fillOpacity="0.14" stroke="#4D7CFE" strokeWidth="1.4" />

          {/* Labels */}
          <text x="40" y="54" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="2" fill="#929298">
            SYSTEM STATUS / 02
          </text>
          <g transform="translate(300 592)">
            <rect x="-106" y="-24" width="212" height="48" fill="#141418" stroke="#4D7CFE" strokeWidth="1.5" />
            <circle cx="-78" cy="0" r="4.5" fill="#4D7CFE" className="art-pulse-dot" />
            <text x="12" y="5" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="13" letterSpacing="2.5" fill="#F3F3F0">
              IN DEVELOPMENT
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'elements') {
    const bars = [190, 265, 230, 340, 390, 445];
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#111116] text-paper">
        <svg viewBox="0 0 900 620" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <pattern id="el-grid" width="45" height="45" patternUnits="userSpaceOnUse">
              <path d="M 45 0 L 0 0 0 45" fill="none" stroke="#F3F3F0" strokeOpacity="0.045" />
            </pattern>
          </defs>
          <rect width="900" height="620" fill="url(#el-grid)" />

          {/* Probability curve */}
          <path
            d="M110 470 C 240 460, 280 160, 450 160 C 620 160, 660 440, 800 120"
            fill="none"
            stroke="#4D7CFE"
            strokeOpacity="0.85"
            strokeWidth="3"
            className="art-curve"
          />

          {/* 6 chapter monoliths */}
          {bars.map((h, i) => {
            const x = 104 + i * 118;
            const y = 520 - h;
            return (
              <g key={i} className="art-monolith" style={{ transition: `transform .7s cubic-bezier(.2,.8,.2,1) ${i * 45}ms` }}>
                <rect
                  x={x}
                  y={y}
                  width="76"
                  height={h}
                  fill={i % 2 === 0 ? 'rgba(243,243,240,0.04)' : 'rgba(243,243,240,0.08)'}
                  stroke="#F3F3F0"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <line x1={x} y1={y + 34} x2={x + 76} y2={y + 34} stroke="#4D7CFE" strokeOpacity="0.8" strokeWidth="2" />
                <text
                  x={x + 38}
                  y={y + 82}
                  textAnchor="middle"
                  fontFamily="Inter Tight, sans-serif"
                  fontWeight="600"
                  fontSize="34"
                  fill="#F3F3F0"
                >
                  0{i + 1}
                </text>
              </g>
            );
          })}

          <line x1="88" y1="520" x2="830" y2="520" stroke="#F3F3F0" strokeOpacity="0.5" strokeWidth="2" />
          <text x="88" y="572" fontFamily="IBM Plex Mono, monospace" fontSize="14" letterSpacing="2.5" fill="#B8B8C0">
            ELEMENTS OF AI — SIX CHAPTERS
          </text>
          <text x="642" y="572" fontFamily="IBM Plex Mono, monospace" fontSize="14" letterSpacing="2" fill="#929298">
            2 ECTS CREDITS
          </text>
          <text x="88" y="64" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="2.5" fill="#929298">
            HELSINKI / MINNALEARN
          </text>
        </svg>
      </div>
    );
  }

  // Ganjifeh — archival octagram geometry on warm parchment (conceptual artwork, not screenshot)
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#EAE3D4] text-ink">
      <svg viewBox="0 0 900 560" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <pattern id="gj-lattice" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect x="0" y="0" width="44" height="44" fill="none" stroke="#0B0B0D" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#EAE3D4" />
        <rect width="900" height="560" fill="url(#gj-lattice)" />

        {/* Persian arch backdrop */}
        <path
          d="M150 520 L150 230 C150 130, 260 92, 450 52 C640 92, 750 130, 750 230 L750 520"
          fill="none"
          stroke="#0B0B0D"
          strokeOpacity="0.16"
          strokeWidth="1.6"
        />
        <path
          d="M176 520 L176 238 C176 150, 282 114, 450 76 C618 114, 724 150, 724 238 L724 520"
          fill="none"
          stroke="#0B0B0D"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* 3 overlapping archival cards */}
        {[
          { x: 214, y: 116, r: -12, label: 'ARCHIVE' },
          { x: 466, y: 104, r: 11, label: 'HISTORY' },
          { x: 344, y: 128, r: -1, label: 'GANJIFEH', front: true },
        ].map((card, i) => (
          <g
            key={i}
            className={card.front ? 'art-card-front' : 'art-card-back'}
            style={{
              transform: card.front ? undefined : undefined,
              transition: `transform .85s cubic-bezier(.2,.8,.2,1) ${i * 40}ms`,
            }}
          >
            <g transform={`translate(${card.x} ${card.y}) rotate(${card.r})`}>
              <rect x="0" y="0" width="240" height="350" fill="#F5F1E8" stroke="#0B0B0D" strokeWidth="2.5" />
              <rect x="12" y="12" width="216" height="326" fill="none" stroke="#0B0B0D" strokeWidth="1" />

              {/* Octagram star motif */}
              <g transform="translate(120 168)">
                <rect x="-52" y="-52" width="104" height="104" fill="none" stroke="#0B0B0D" strokeWidth="2" />
                <rect
                  x="-52"
                  y="-52"
                  width="104"
                  height="104"
                  fill="none"
                  stroke="#0B0B0D"
                  strokeWidth="2"
                  transform="rotate(45)"
                />
                <circle cx="0" cy="0" r="34" fill="none" stroke="#0B0B0D" strokeWidth="1.6" />
                <circle cx="0" cy="0" r="12" fill="#0B0B0D" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <circle
                    key={a}
                    cx={Math.cos((a * Math.PI) / 180) * 68}
                    cy={Math.sin((a * Math.PI) / 180) * 68}
                    r="3"
                    fill="#0B0B0D"
                  />
                ))}
              </g>

              {/* Corner ornaments */}
              <rect x="24" y="26" width="12" height="12" fill="#0B0B0D" />
              <rect x="204" y="26" width="12" height="12" fill="#0B0B0D" />
              <rect x="24" y="312" width="12" height="12" fill="#0B0B0D" />
              <rect x="204" y="312" width="12" height="12" fill="#0B0B0D" />

              <text
                x="120"
                y="322"
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11"
                letterSpacing="2"
                fill="#0B0B0D"
              >
                {card.label}
              </text>
            </g>
          </g>
        ))}

        <text x="52" y="54" fontFamily="IBM Plex Mono, monospace" fontSize="12" letterSpacing="2.4" fill="#3F3B33">
          GANJIFEH — TRADITIONAL PERSIAN PLAYING CARDS
        </text>
      </svg>
    </div>
  );
}
