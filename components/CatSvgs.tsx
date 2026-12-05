const INK = "#1C1C1C";

export function CatSleeping({ annoyed = false }: { annoyed?: boolean }) {
  return (
    <svg width="170" height="96" viewBox="0 0 170 96" aria-hidden="true">
      <g strokeLinejoin="round" strokeLinecap="round">
        <path className="cat-tail" d="M150 90 C168 90 168 70 150 66" fill="none" strokeWidth="8" stroke={INK} />
        <path d="M26 92 C24 58 58 38 100 38 C138 38 158 60 156 92 Z" fill={INK} />
        <path d="M12 48 L16 22 L34 38 Z" fill={INK} />
        <path d="M44 36 L62 22 L64 48 Z" fill={INK} />
        <path d="M18 39 L19.5 30 L26 36 Z" fill="#3A3A3A" />
        <path d="M51 36 L58.5 30.5 L59.5 41 Z" fill="#3A3A3A" />
        <ellipse cx="38" cy="62" rx="30" ry="26" fill={INK} />
        {annoyed ? (
          <path d="M22 60 L32 64 M54 60 L44 64" fill="none" stroke="#BDBDBD" strokeWidth="2.4" />
        ) : (
          <path d="M22 63 Q27 67 32 63 M44 63 Q49 67 54 63" fill="none" stroke="#BDBDBD" strokeWidth="2.2" />
        )}
        <path d="M36 70 L40 70 L38 72.5 Z" fill="#6A6A6A" />
        <path d="M4 68 L20 69 M4 75 L20 72 M72 68 L56 69 M72 75 L56 72" fill="none" strokeWidth="1.3" stroke="#9A9A9A" />
        <path d="M48 92 C52 84 64 84 68 92" fill={INK} stroke="#3A3A3A" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function CatSitting() {
  return (
    <svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 56 C4 56 3 42 11 39" fill="none" stroke={INK} strokeWidth="5" />
        <path d="M14 58 C10 40 16 26 30 24 C42 22 50 34 50 58 Z" fill={INK} />
        <circle cx="44" cy="20" r="13" fill={INK} />
        <path d="M33 13 L35 1 L43 9 Z" fill={INK} />
        <path d="M48 8 L56 0 L57 14 Z" fill={INK} />
        <circle cx="49" cy="19" r="2.2" fill="#F2D15C" />
        <circle cx="41" cy="19" r="2.2" fill="#F2D15C" />
        <path d="M44.5 24 L46.5 24 L45.5 25.5 Z" fill="#6A6A6A" />
      </g>
    </svg>
  );
}

export function Paw({ size = 18, color = "#D4D4D4" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g fill={color}>
        <ellipse cx="12" cy="16" rx="5.2" ry="4.4" />
        <circle cx="5.5" cy="10" r="2.3" />
        <circle cx="9.5" cy="6" r="2.3" />
        <circle cx="14.5" cy="6" r="2.3" />
        <circle cx="18.5" cy="10" r="2.3" />
      </g>
    </svg>
  );
}

export function YarnBall() {
  return (
    <svg width="48" height="48" viewBox="0 0 92 92" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <circle cx="46" cy="46" r="34" fill="#2F6FED" />
        <path d="M18 34 C34 22 58 22 74 34" stroke="#1F4FB8" strokeWidth="3" />
        <path d="M14 48 C34 38 60 38 78 50" stroke="#1F4FB8" strokeWidth="3" />
        <path d="M20 64 C36 54 58 56 72 66" stroke="#1F4FB8" strokeWidth="3" />
        <path d="M30 16 C24 34 26 60 40 78" stroke="#7FA4F5" strokeWidth="3" />
        <path d="M58 14 C66 34 64 60 52 79" stroke="#7FA4F5" strokeWidth="3" />
      </g>
    </svg>
  );
}
