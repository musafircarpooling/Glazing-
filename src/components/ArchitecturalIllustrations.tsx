/**
 * Custom architectural drafting line-art illustrations and blueprint floorplan backdrop
 * tailored for London Glazing & Construction Ltd.
 */

export function BlueprintFloorplanBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="lgc-architectural-plan"
          width="420"
          height="420"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-8)"
        >
          {/* Drafting grid */}
          <path
            d="M0 70H420M0 140H420M0 210H420M0 280H420M0 350H420M70 0V420M140 0V420M210 0V420M280 0V420M350 0V420"
            stroke="#052647"
            strokeWidth="0.6"
            opacity="0.06"
          />

          {/* Outer wall elevation */}
          <rect
            x="28"
            y="26"
            width="210"
            height="148"
            fill="none"
            stroke="#052647"
            strokeWidth="1.6"
            opacity="0.11"
          />
          <rect
            x="35"
            y="33"
            width="196"
            height="134"
            fill="none"
            stroke="#052647"
            strokeWidth="0.8"
            opacity="0.09"
          />

          {/* Interior partition & door swing arc */}
          <path
            d="M140 33V112M140 167V150"
            stroke="#052647"
            strokeWidth="1.4"
            opacity="0.11"
          />
          <path
            d="M140 150L174 150"
            stroke="#052647"
            strokeWidth="1.1"
            opacity="0.12"
          />
          <path
            d="M174 150A34 34 0 0 0 140 116"
            fill="none"
            stroke="#052647"
            strokeWidth="0.9"
            strokeDasharray="3 3"
            opacity="0.12"
          />

          {/* Bay window plan geometry */}
          <path
            d="M52 26L68 6H122L138 26"
            fill="none"
            stroke="#052647"
            strokeWidth="1.5"
            opacity="0.12"
          />
          <path
            d="M58 26L71 12H119L132 26"
            fill="none"
            stroke="#052647"
            strokeWidth="0.8"
            opacity="0.09"
          />

          {/* Bi-fold folding door plan */}
          <path
            d="M270 110L292 84L314 110L336 84L358 110L380 84"
            fill="none"
            stroke="#052647"
            strokeWidth="1.3"
            opacity="0.11"
          />
          <line
            x1="264"
            y1="112"
            x2="386"
            y2="112"
            stroke="#052647"
            strokeWidth="1.5"
            opacity="0.1"
          />

          {/* Pyramid roof lantern top-down plan */}
          <g transform="translate(262, 185)" opacity="0.11" stroke="#052647" fill="none">
            <rect x="0" y="0" width="128" height="84" strokeWidth="1.5" />
            <rect x="10" y="10" width="108" height="64" strokeWidth="0.8" />
            <line x1="0" y1="0" x2="44" y2="42" strokeWidth="1.1" />
            <line x1="128" y1="0" x2="84" y2="42" strokeWidth="1.1" />
            <line x1="0" y1="84" x2="44" y2="42" strokeWidth="1.1" />
            <line x1="128" y1="84" x2="84" y2="42" strokeWidth="1.1" />
            <line x1="44" y1="42" x2="84" y2="42" strokeWidth="1.4" />
            <line x1="64" y1="10" x2="64" y2="74" strokeWidth="0.7" strokeDasharray="3 3" />
          </g>

          {/* Architectural room / dimension callouts */}
          <g opacity="0.11" stroke="#052647" fill="none">
            <line x1="28" y1="210" x2="238" y2="210" strokeWidth="0.9" />
            <line x1="28" y1="202" x2="28" y2="218" strokeWidth="0.9" />
            <line x1="238" y1="202" x2="238" y2="218" strokeWidth="0.9" />
            <circle cx="133" cy="246" r="14" strokeWidth="1" />
          </g>
          <text
            x="114"
            y="204"
            fill="#052647"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            opacity="0.14"
          >
            4.20 m
          </text>
          <text
            x="126"
            y="250"
            fill="#052647"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            opacity="0.14"
          >
            12
          </text>

          {/* Lower casement window elevation */}
          <g transform="translate(36, 286)" opacity="0.1" stroke="#052647" fill="none">
            <rect x="0" y="0" width="160" height="92" strokeWidth="1.5" />
            <line x1="53" y1="0" x2="53" y2="92" strokeWidth="1.2" />
            <line x1="107" y1="0" x2="107" y2="92" strokeWidth="1.2" />
            <line x1="0" y1="28" x2="160" y2="28" strokeWidth="1" />
            <path d="M53 28L107 60L53 92" strokeWidth="0.8" strokeDasharray="3 3" />
          </g>

          {/* Door double-swing circle */}
          <g transform="translate(278, 326)" opacity="0.1" stroke="#052647" fill="none">
            <line x1="0" y1="48" x2="110" y2="48" strokeWidth="1.5" />
            <path d="M10 48A44 44 0 0 1 54 4" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M98 48A44 44 0 0 0 54 4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="10" y1="48" x2="10" y2="4" strokeWidth="1.1" />
            <line x1="98" y1="48" x2="98" y2="4" strokeWidth="1.1" />
          </g>

          {/* Dimension text */}
          <text
            x="298"
            y="302"
            fill="#052647"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
            opacity="0.13"
          >
            1.80 m
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lgc-architectural-plan)" />
    </svg>
  );
}

export function WindowElevationSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="10" y="10" width="100" height="68" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="16" y="16" width="88" height="56" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <line x1="45" y1="16" x2="45" y2="72" stroke="currentColor" strokeWidth="1.8" />
      <line x1="75" y1="16" x2="75" y2="72" stroke="currentColor" strokeWidth="1.8" />
      <line x1="16" y1="34" x2="104" y2="34" stroke="currentColor" strokeWidth="1.5" />
      {/* Casement swing indicator lines */}
      <path d="M16 34L45 53L16 72" stroke="#E0A938" strokeWidth="1.3" strokeDasharray="3 2.5" />
      <path d="M104 34L75 53L104 72" stroke="#E0A938" strokeWidth="1.3" strokeDasharray="3 2.5" />
      {/* Glass sheen lines */}
      <line x1="51" y1="42" x2="63" y2="54" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <line x1="56" y1="40" x2="69" y2="53" stroke="currentColor" strokeWidth="1" opacity="0.25" />
    </svg>
  );
}

export function BifoldDoorSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Frame */}
      <path d="M8 14H112V74H8V14Z" stroke="currentColor" strokeWidth="2.2" />
      {/* Track bottom */}
      <line x1="4" y1="74" x2="116" y2="74" stroke="currentColor" strokeWidth="2.5" />
      {/* Folded panels */}
      <polygon points="14,18 38,24 38,68 14,74" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.06" />
      <polygon points="38,24 62,18 62,74 38,68" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.03" />
      <polygon points="62,18 86,24 86,68 62,74" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.06" />
      <polygon points="86,24 106,18 106,74 86,68" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.03" />
      {/* Motion arrow */}
      <path d="M26 9H94M88 5L94 9L88 13" stroke="#E0A938" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GlazingRepairSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Double-glazing cross-section */}
      <rect x="18" y="14" width="12" height="60" rx="1" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.08" />
      <rect x="48" y="14" width="12" height="60" rx="1" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.08" />
      {/* Spacer bar & seal */}
      <rect x="30" y="64" width="18" height="10" stroke="#E0A938" strokeWidth="1.8" fill="#E0A938" fillOpacity="0.18" />
      <rect x="30" y="14" width="18" height="8" stroke="#E0A938" strokeWidth="1.8" fill="#E0A938" fillOpacity="0.18" />
      {/* Hinge / lock schematic right */}
      <rect x="74" y="20" width="26" height="48" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="87" cy="34" r="4.5" stroke="#E0A938" strokeWidth="1.6" />
      <path d="M87 38.5V48" stroke="#E0A938" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="80" y1="58" x2="94" y2="58" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

export function RoofLanternSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Base curb */}
      <polygon points="10,64 110,64 98,74 22,74" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.06" />
      <line x1="10" y1="64" x2="110" y2="64" stroke="currentColor" strokeWidth="2.2" />
      {/* Pyramid rafters */}
      <line x1="16" y1="64" x2="48" y2="26" stroke="currentColor" strokeWidth="2" />
      <line x1="104" y1="64" x2="72" y2="26" stroke="currentColor" strokeWidth="2" />
      <line x1="48" y1="26" x2="72" y2="26" stroke="#E0A938" strokeWidth="2.4" />
      {/* Glazing ribs */}
      <line x1="38" y1="64" x2="56" y2="26" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <line x1="60" y1="64" x2="60" y2="26" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <line x1="82" y1="64" x2="64" y2="26" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      {/* Overhead sun rays */}
      <path d="M60 8V17M42 12L47 18M78 12L73 18" stroke="#E0A938" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function RemovalTruckSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Cargo box */}
      <rect x="12" y="20" width="62" height="42" rx="2" stroke="currentColor" strokeWidth="2.1" fill="currentColor" fillOpacity="0.05" />
      {/* Cab */}
      <path d="M74 34H96L108 48V62H74V34Z" stroke="currentColor" strokeWidth="2.1" fill="currentColor" fillOpacity="0.08" />
      {/* Windshield */}
      <path d="M80 39H93L101 48H80V39Z" stroke="#E0A938" strokeWidth="1.5" />
      {/* Ground line */}
      <line x1="6" y1="68" x2="114" y2="68" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
      {/* Wheels */}
      <circle cx="32" cy="64" r="8" fill="#ffffff" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="32" cy="64" r="3" fill="#E0A938" />
      <circle cx="92" cy="64" r="8" fill="#ffffff" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="92" cy="64" r="3" fill="#E0A938" />
      {/* Motion lines */}
      <line x1="20" y1="34" x2="46" y2="34" stroke="#E0A938" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="26" y1="42" x2="54" y2="42" stroke="currentColor" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
    </svg>
  );
}
