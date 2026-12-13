export default function AssistantPreview() {
  return (
    <svg
      className="art"
      viewBox="0 0 400 225"
      role="img"
      aria-label="Fictional dashboard illustration showing library loans, not the company interface"
    >
      <g stroke="#372748" strokeWidth="2">
        <rect x="36" y="24" width="332" height="184" rx="8" fill="#372748" />
        <rect x="31" y="19" width="332" height="184" rx="8" fill="#fffaf6" />
        <path d="M31 48h332" />
        <circle cx="47" cy="34" r="4" fill="#ffafd0" />
        <circle cx="61" cy="34" r="4" fill="#ffda75" />
        <circle cx="75" cy="34" r="4" fill="#91e2cf" />
        <rect x="49" y="62" width="296" height="33" rx="8" fill="#f6eaff" />
        <path d="M310 78h18m-7-7 7 7-7 7" fill="none" />
        {[27, 39, 24, 51, 35, 65, 44].map((h, i) => (
          <rect
            key={i}
            x={186 + i * 22}
            y={177 - h}
            width="14"
            height={h}
            rx="2"
            fill={i === 5 ? "#ff91c0" : "#c2acff"}
          />
        ))}
      </g>
      <g fill="#372748" fontFamily="Inter, sans-serif" fontWeight="700">
        <text x="343" y="38" textAnchor="end" fontSize="12">
          CONCEPT · SAMPLE DATA
        </text>
        <text x="61" y="83" fontSize="14">
          Which day had the most loans?
        </text>
        <text x="50" y="126" fontSize="13">
          Library loans
        </text>
        <text x="50" y="154" fontSize="23">
          Saturday
        </text>
        <text x="50" y="176" fontSize="14">
          65 books
        </text>
        {[..."MTWTFSS"].map((d, i) => (
          <text
            key={i}
            x={193 + i * 22}
            y="192"
            textAnchor="middle"
            fontSize="11"
          >
            {d}
          </text>
        ))}
      </g>
    </svg>
  );
}
