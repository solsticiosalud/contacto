interface LeafConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  opacity: number;
}

const LEAVES: LeafConfig[] = [
  { id: 1, left: '6%', size: 18, duration: '15s', delay: '0s', color: '#A8B8A0', opacity: 0.45 },
  { id: 2, left: '16%', size: 14, duration: '19s', delay: '-5s', color: '#7D9275', opacity: 0.3 },
  { id: 3, left: '28%', size: 16, duration: '17s', delay: '-11s', color: '#E8D5D0', opacity: 0.55 },
  { id: 4, left: '42%', size: 13, duration: '21s', delay: '-3s', color: '#A8B8A0', opacity: 0.35 },
  { id: 5, left: '56%', size: 17, duration: '16s', delay: '-9s', color: '#7D9275', opacity: 0.28 },
  { id: 6, left: '70%', size: 15, duration: '20s', delay: '-14s', color: '#E8D5D0', opacity: 0.5 },
  { id: 7, left: '83%', size: 19, duration: '18s', delay: '-7s', color: '#A8B8A0', opacity: 0.4 },
  { id: 8, left: '93%', size: 14, duration: '22s', delay: '-12s', color: '#7D9275', opacity: 0.3 },
];

export function FallingLeaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden"
    >
      {LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          className="falling-leaf absolute -top-10"
          style={{
            left: leaf.left,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size * 1.35}
            viewBox="0 0 24 32"
            fill="none"
            style={{ opacity: leaf.opacity }}
          >
            <path
              d="M12 2C18 7 21 14 19 22C17 27 13 30 12 30C11 30 7 27 5 22C3 14 6 7 12 2Z"
              fill={leaf.color}
            />
            <path
              d="M12 5V28"
              stroke="#5C6F55"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
