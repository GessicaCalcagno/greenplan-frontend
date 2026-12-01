const INK = "#4a3b36";
const POT = "#e8b88a";
const LEAF = "#4f9a3a";
const LEAF_LIGHT = "#6fae4f";
const CREAM = "#fff3dc";

function Face({ cx, cy, cheek = "#ff8fab" }) {
  return (
    <g>
      <circle cx={cx - 5} cy={cy} r="1.8" fill={INK} />
      <circle cx={cx + 5} cy={cy} r="1.8" fill={INK} />
      <path
        d={`M${cx - 3} ${cy + 4} Q${cx} ${cy + 7} ${cx + 3} ${cy + 4}`}
        stroke={INK}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={cx - 8.5} cy={cy + 3.5} r="2" fill={cheek} opacity="0.65" />
      <circle cx={cx + 8.5} cy={cy + 3.5} r="2" fill={cheek} opacity="0.65" />
    </g>
  );
}

function Leaf({ cx, cy, rx = 3, ry = 7, rot = 0, fill = LEAF }) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill={fill}
      transform={`rotate(${rot} ${cx} ${cy})`}
    />
  );
}

const ICONS = {
  aromatic: (
    <>
      <Leaf cx={32} cy={16} rot={0} />
      <Leaf cx={23} cy={19} rot={-35} />
      <Leaf cx={41} cy={19} rot={35} />
      <circle cx="32" cy="41" r="16" fill={CREAM} stroke="#f1e3d6" strokeWidth="1.5" />
      <Face cx={32} cy={41} />
    </>
  ),
  succulent: (
    <>
      <rect x="15" y="20" width="34" height="34" rx="17" fill="#97c459" />
      <circle cx="32" cy="17" r="4.5" fill="#ff8fab" />
      <circle cx="32" cy="17" r="1.6" fill="#ffe3ea" />
      <circle cx="22" cy="30" r="1.2" fill="#e3f2d3" />
      <circle cx="42" cy="28" r="1.2" fill="#e3f2d3" />
      <rect x="19" y="46" width="26" height="12" rx="3" fill={POT} />
      <Face cx={32} cy={36} />
    </>
  ),
  flower: (
    <>
      <path d="M32 38 L32 57" stroke="#2f6b2f" strokeWidth="3" strokeLinecap="round" />
      <Leaf cx={24} cy={50} rx={3} ry={7} rot={-45} />
      <Leaf cx={40} cy={50} rx={3} ry={7} rot={45} />
      <path
        d="M19 19 L24 9 L28 17 L32 7 L36 17 L40 9 L45 19 C45 33 39 40 32 40 C25 40 19 33 19 19 Z"
        fill="#c9a0e8"
        stroke="#a97cc9"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <Face cx={32} cy={27} cheek="#ff8fab" />
    </>
  ),
  shrub: (
    <>
      <rect x="22" y="46" width="20" height="12" rx="3" fill={POT} />
      <circle cx="21" cy="33" r="11" fill={LEAF_LIGHT} />
      <circle cx="43" cy="33" r="11" fill={LEAF_LIGHT} />
      <circle cx="32" cy="24" r="12" fill={LEAF_LIGHT} />
      <circle cx="32" cy="38" r="11" fill={LEAF_LIGHT} />
      <circle cx="18" cy="24" r="2.5" fill="#ff8fab" />
      <circle cx="46" cy="25" r="2.5" fill="#ff8fab" />
      <circle cx="30" cy="13" r="2.5" fill="#ff8fab" />
      <Face cx={32} cy={32} />
    </>
  ),
  climber: (
    <>
      <path
        d="M32 46 C18 40 46 34 32 26 C20 20 42 14 35 6"
        stroke="#2f6b2f"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <Leaf cx={23} cy={38} rx={3.5} ry={6} rot={-50} fill={LEAF_LIGHT} />
      <Leaf cx={41} cy={32} rx={3.5} ry={6} rot={50} fill={LEAF_LIGHT} />
      <Leaf cx={25} cy={22} rx={3.5} ry={6} rot={-50} fill={LEAF_LIGHT} />
      <Leaf cx={41} cy={13} rx={3.5} ry={6} rot={50} fill={LEAF_LIGHT} />
      <rect x="18" y="46" width="28" height="13" rx="3.5" fill={POT} />
      <Face cx={32} cy={51} />
    </>
  ),
  tree: (
    <>
      <rect x="28" y="36" width="8" height="22" rx="3" fill="#8a6a4f" />
      <circle cx="21" cy="31" r="10" fill={LEAF} />
      <circle cx="43" cy="31" r="10" fill={LEAF} />
      <circle cx="32" cy="22" r="14" fill={LEAF} />
      <Face cx={32} cy={28} />
    </>
  ),
  foliage: (
    <>
      <path
        d="M32 5 C54 13 56 40 32 59 C8 40 10 13 32 5 Z"
        fill={LEAF}
        stroke="#2f6b2f"
        strokeWidth="1.5"
      />
      <ellipse cx="32" cy="34" rx="15" ry="19" fill={LEAF_LIGHT} opacity="0.55" />
      <Face cx={32} cy={33} />
    </>
  ),
  grass: (
    <>
      <path d="M26 46 Q19 28 11 16" stroke={LEAF_LIGHT} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M29 46 Q26 26 21 8" stroke={LEAF} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M32 46 L32 5" stroke={LEAF_LIGHT} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M35 46 Q38 26 43 8" stroke={LEAF} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M38 46 Q45 28 53 16" stroke={LEAF_LIGHT} strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="17" y="44" width="30" height="15" rx="4" fill={POT} />
      <Face cx={32} cy={50} />
    </>
  ),
  edible: (
    <>
      <circle cx="32" cy="37" r="19" fill="#ff6b5b" />
      <rect x="31" y="9" width="2.4" height="9" rx="1" fill="#2f6b2f" />
      <Leaf cx={25} cy={19} rx={7} ry={3} rot={-25} />
      <Leaf cx={39} cy={19} rx={7} ry={3} rot={25} />
      <Face cx={32} cy={38} cheek="#ffd1dc" />
    </>
  ),
};

export default function ArchetypeIcon({ archetype, size = 48, className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[archetype] ?? ICONS.foliage}
    </svg>
  );
}