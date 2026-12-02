import React from 'react';

export type RobotMood = 'idle' | 'happy' | 'thinking' | 'oops' | 'celebrate';
export type Direction = 'UP' | 'RIGHT' | 'DOWN' | 'LEFT';

interface RobotProps {
  mood?: RobotMood;
  direction?: Direction;
  size?: number;
  className?: string;
}

export const RobotCharacter: React.FC<RobotProps> = ({
  mood = 'idle',
  direction = 'RIGHT',
  size = 96,
  className = '',
}) => {
  const rotationMap: Record<Direction, number> = {
    UP: -90,
    RIGHT: 0,
    DOWN: 90,
    LEFT: 180,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Robot Koding"
    >
      {/* Antenna */}
      <line x1="60" y1="12" x2="60" y2="26" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
      <circle
        cx="60"
        cy="10"
        r="6"
        fill={mood === 'celebrate' || mood === 'happy' ? '#F59E0B' : mood === 'oops' ? '#EF4444' : '#3B82F6'}
        stroke="#0F172A"
        strokeWidth="2.5"
      />

      {/* Side Ears */}
      <rect x="16" y="42" width="10" height="22" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
      <rect x="94" y="42" width="10" height="22" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />

      {/* Head */}
      <rect x="24" y="26" width="72" height="52" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      {/* Visor */}
      <rect x="33" y="36" width="54" height="32" rx="8" fill="#0F172A" />

      {/* Eyes based on mood */}
      {mood === 'oops' ? (
        <>
          <path d="M43 46L51 54M51 46L43 54" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
          <path d="M69 46L77 54M77 46L69 54" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === 'happy' || mood === 'celebrate' ? (
        <>
          <path d="M41 52C43 46 51 46 53 52" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M67 52C69 46 77 46 79 52" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="47" cy="50" r="5" fill="#38BDF8" />
          <circle cx="73" cy="50" r="5" fill="#38BDF8" />
          <circle cx="48.5" cy="48.5" r="1.5" fill="#FFFFFF" />
          <circle cx="74.5" cy="48.5" r="1.5" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {mood === 'happy' || mood === 'celebrate' ? (
        <path d="M51 59C55 64 65 64 69 59" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
      ) : mood === 'oops' ? (
        <path d="M52 62C56 58 64 58 68 62" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <line x1="52" y1="60" x2="68" y2="60" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      )}

      {/* Body */}
      <rect x="34" y="80" width="52" height="26" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
      {/* Direction Indicator Arrow on Chest */}
      <g transform={`translate(60, 93) rotate(${rotationMap[direction]})`}>
        <circle cx="0" cy="0" r="9" fill="#2563EB" />
        <path d="M-3.5 -3.5L4.5 0L-3.5 3.5V-3.5Z" fill="#FFFFFF" />
      </g>

      {/* Wheels */}
      <rect x="38" y="106" width="14" height="8" rx="3" fill="#334155" />
      <rect x="68" y="106" width="14" height="8" rx="3" fill="#334155" />
    </svg>
  );
};

export const StarGoalIcon: React.FC<{ size?: number; collected?: boolean }> = ({
  size = 44,
  collected = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Bintang Tujuan"
    className={collected ? 'scale-110 transition-transform' : ''}
  >
    <path
      d="M24 4L29.7 15.6L42.5 17.4L33.2 26.4L35.4 39.2L24 33.1L12.6 39.2L14.8 26.4L5.5 17.4L18.3 15.6L24 4Z"
      fill={collected ? '#10B981' : '#FBBF24'}
      stroke="#0F172A"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="23" r="4" fill="#FEF3C7" />
  </svg>
);

export const BatteryGoalIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-label="Baterai Energi">
    <rect x="18" y="4" width="12" height="5" rx="2" fill="#334155" />
    <rect x="11" y="9" width="26" height="34" rx="5" fill="#ECFDF5" stroke="#0F172A" strokeWidth="2.5" />
    <rect x="15" y="15" width="18" height="24" rx="2" fill="#10B981" />
    <path d="M25 18L19 27H24L22 35L29 25H24L25 18Z" fill="#FEF08A" />
  </svg>
);

export type FlowchartShapeType = 'oval' | 'rect' | 'diamond' | 'arrow';

export const FlowchartSymbol: React.FC<{
  type: FlowchartShapeType;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ type, label, size = 'md' }) => {
  const dims =
    size === 'sm' ? 'w-20 h-11' : size === 'lg' ? 'w-36 h-20' : 'w-28 h-14';

  return (
    <div className={`relative inline-flex items-center justify-center ${dims}`}>
      {type === 'oval' && (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <rect
            x="4"
            y="6"
            width="112"
            height="48"
            rx="24"
            fill="#EFF6FF"
            stroke="#1D4ED8"
            strokeWidth="3.5"
          />
        </svg>
      )}
      {type === 'rect' && (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <rect
            x="4"
            y="6"
            width="112"
            height="48"
            rx="4"
            fill="#F8FAFC"
            stroke="#0F172A"
            strokeWidth="3.5"
          />
        </svg>
      )}
      {type === 'diamond' && (
        <svg viewBox="0 0 120 64" className="w-full h-full">
          <polygon
            points="60,4 116,32 60,60 4,32"
            fill="#FFFBEB"
            stroke="#B45309"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {type === 'arrow' && (
        <svg viewBox="0 0 120 60" className="w-full h-full">
          <line x1="16" y1="30" x2="94" y2="30" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="106,30 86,18 86,42" fill="#0F172A" />
        </svg>
      )}
      {label && (
        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-900 px-2 text-center leading-tight pointer-events-none">
          {label}
        </span>
      )}
    </div>
  );
};

export const IllustrationBrushTeeth: React.FC = () => (
  <svg viewBox="0 0 120 80" className="w-full h-20" aria-label="Ilustrasi Menggosok Gigi">
    {/* Step 1: Toothbrush */}
    <rect x="10" y="44" width="28" height="7" rx="3.5" fill="#2563EB" />
    <rect x="28" y="37" width="10" height="7" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
    <path d="M43 44H49M47 41L50 44L47 47" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Step 2: Paste on Brush */}
    <rect x="54" y="44" width="24" height="7" rx="3.5" fill="#2563EB" />
    <rect x="68" y="37" width="10" height="7" rx="1.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
    <path d="M68 35C71 31 75 31 78 35" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M83 44H89M87 41L90 44L87 47" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Step 3: Clean Tooth */}
    <path
      d="M97 27C97 23 102 22 104 25C106 22 111 23 111 27C111 33 108 42 106 49C105 51 103 44 102 49C100 42 97 33 97 27Z"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth="2"
    />
    <path d="M104 16V20M114 22L111 24M94 22L97 24" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IllustrationUmbrella: React.FC = () => (
  <svg viewBox="0 0 120 80" className="w-full h-20" aria-label="Ilustrasi Hujan dan Payung">
    {/* Raincloud */}
    <path
      d="M22 30C18 30 15 27 15 23C15 19.5 17.5 16.8 21 16.2C22.5 12.5 26 10 30.5 10C36 10 40.5 14 41 19.2C43.5 20 45 22.3 45 25C45 28 42.5 30 39.5 30H22Z"
      fill="#CBD5E1"
      stroke="#334155"
      strokeWidth="2"
    />
    <line x1="22" y1="36" x2="19" y2="44" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="30" y1="36" x2="27" y2="44" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="38" y1="36" x2="35" y2="44" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />

    {/* Umbrella */}
    <path d="M62 36C62 22 74 14 86 14C98 14 110 22 110 36H62Z" fill="#2563EB" stroke="#0F172A" strokeWidth="2.5" />
    <line x1="86" y1="10" x2="86" y2="60" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
    <path d="M86 60C86 64 92 64 92 60" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export const IllustrationClap: React.FC = () => (
  <svg viewBox="0 0 120 80" className="w-full h-20" aria-label="Ilustrasi Tepuk Tangan 3 Kali">
    {/* Hands */}
    <rect x="34" y="28" width="18" height="32" rx="7" transform="rotate(-14 34 28)" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
    <rect x="66" y="24" width="18" height="32" rx="7" transform="rotate(14 66 24)" fill="#FCD34D" stroke="#0F172A" strokeWidth="2.5" />
    {/* Motion arcs */}
    <path d="M52 14L56 21M60 11V19M68 14L64 21" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
    {/* Repeat badge text */}
    <text x="60" y="73" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">
      × 3 Kali
    </text>
  </svg>
);
