import { motion } from "framer-motion";

export default function Logo({ size = 120, steam = true, withText = true }) {
  const s = (x, d) => (
    <motion.path
      d={`M${x} 52 q-6 -9 0 -18 t0 -18`}
      fill="none"
      stroke="#fff"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0"
      animate={steam ? { opacity: [0, 0.6, 0], y: [6, -8] } : { opacity: 0 }}
      transition={{
        duration: 2.6,
        repeat: Infinity,
        delay: d,
        ease: "easeOut",
      }}
    />
  );
  return (
    <svg
      width={size}
      height={size * (withText ? 1.02 : 0.7)}
      viewBox={`0 0 160 ${withText ? 164 : 112}`}
      role="img"
      aria-label="KUKSI HOUSE"
    >
      <defs>
        <mask id="kuksi-bowl-mask">
          <rect x="0" y="0" width="160" height="115" fill="white" />
          <polygon
            points="27.3,9.2 31.6,6.9 67.9,72.4 64.4,73.6"
            fill="black"
            stroke="black"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <polygon
            points="15.7,24.6 19.7,20.8 63.2,69.5 59.5,71.3"
            fill="black"
            stroke="black"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="37" y="71.8" width="114" height="2.1" fill="black" />
          <path
            d="M 140.4 77.1 C 136.9 91.6, 120.6 101.4, 91.6 102.6 C 114.3 99.1, 129.3 90.4, 137.5 77.1 Z"
            fill="black"
          />
          <path
            d="M 134.6 78.8 C 129.9 88.7, 119.5 95.6, 106.1 98.5 C 118.3 94.5, 127.6 87.5, 132.8 78.8 Z"
            fill="black"
          />
          <path
            d="M 45.2 76.5 C 48.7 77.1, 52.2 77.1, 55.1 77.1 C 52.2 77.6, 48.7 77.6, 45.8 77.6 Z"
            fill="black"
          />
          <polygon
            points="79.5,102.6 107.3,102.6 106.7,103.7 80.0,103.7"
            fill="black"
          />
        </mask>
      </defs>

      {s(62, 0)}
      {s(82, 0.8)}
      {s(102, 1.6)}

      <path
        mask="url(#kuksi-bowl-mask)"
        d="M 44.1 71.8 C 44.1 65.5, 48.7 63.1, 53.4 65.5 L 60.3 68.9 C 62.6 62.6, 67.3 58.5, 72.5 59.1 C 76.0 59.7, 78.3 61.4, 80.6 62.0 C 84.1 59.7, 88.7 59.1, 93.4 61.4 C 100.9 64.9, 109.6 68.9, 121.2 70.7 C 122.4 71.3, 121.8 71.8, 119.5 71.8 Z"
        fill="#F5F20C"
      />

      <polygon
        points="15.7,24.6 19.7,20.8 62.6,68.4 59.5,70.1"
        fill="#000000"
        stroke="#D8F213"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <polygon
        points="27.3,9.2 31.6,6.9 67.3,71.3 64.4,72.4"
        fill="#000000"
        stroke="#D8F213"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <path
        mask="url(#kuksi-bowl-mask)"
        d="M 42.9 73.6 L 146.2 73.6 C 146.2 75.3, 145.6 76.5, 144.4 77.1 C 140.9 91.0, 127.0 100.3, 107.9 103.2 L 107.3 107.2 L 80.0 107.2 L 79.5 103.2 C 60.3 100.3, 46.4 91.0, 42.9 77.1 C 41.8 76.5, 42.9 75.3, 42.9 73.6 Z"
        fill="#EE1D12"
      />

      {withText && (
        <text
          x="80"
          y="156"
          textAnchor="middle"
          fontFamily="Montserrat, sans-serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="3"
          fill="#fff"
        >
          KUKSI HOUSE
        </text>
      )}
    </svg>
  );
}
