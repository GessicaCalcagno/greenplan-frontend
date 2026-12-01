const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function Flori({ mood = "happy", size = 56, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-48 -48 96 96"
      aria-hidden="true"
      className={className}
      style={{ flex: `0 0 ${size}px` }}
    >
      {PETAL_ANGLES.map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-29"
          rx="12"
          ry="17"
          transform={`rotate(${angle})`}
          fill="#FF8FAB"
          stroke="#D9567A"
          strokeWidth="2"
        />
      ))}

      <circle r="25" fill="#FFF6E5" stroke="#E8C9A0" strokeWidth="2" />

      <ellipse cx="-9" cy="-2" rx="3.6" ry="4.6" fill="#3B2A2A" />
      <ellipse cx="9" cy="-2" rx="3.6" ry="4.6" fill="#3B2A2A" />

      {mood === "happy" && (
        <path
          d="M-4 7 Q0 13 4 7"
          stroke="#3B2A2A"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {mood === "thirsty" && (
        <>
          <path
            d="M-5 9 Q0 4 5 9"
            stroke="#3B2A2A"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M20 -14 C17 -9 15 -6 15 -3 a5 5 0 0010 0 c0-3-2-6-5-11z"
            fill="#BFE3F7"
            stroke="#4A9AD4"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </>
      )}

      {mood === "ignored" && (
        <>
          <path
            d="M-15 -11 L-5 -15 M15 -11 L5 -15"
            stroke="#3B2A2A"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M-6 9 Q-3 5 0 9 T6 9"
            stroke="#3B2A2A"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}