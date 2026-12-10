interface BotanicalProps {
  className?: string;
}

export function BotanicalSprig({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M60 130C58 95 62 55 74 16"
        stroke="#7D9275"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M61 98C44 93 33 80 31 67C46 69 57 81 61 98Z"
        fill="#A8B8A0"
        fillOpacity="0.42"
      />
      <path
        d="M61 84C77 78 88 65 90 52C75 55 64 67 61 84Z"
        fill="#7D9275"
        fillOpacity="0.28"
      />
      <path
        d="M64 62C49 56 40 45 39 33C52 36 61 46 64 62Z"
        fill="#E8D5D0"
        fillOpacity="0.65"
      />
      <path
        d="M68 44C80 39 89 29 91 18C79 21 71 31 68 44Z"
        fill="#A8B8A0"
        fillOpacity="0.35"
      />
      <circle cx="75" cy="14" r="3" fill="#E8D5D0" />
    </svg>
  );
}

export function BotanicalDivider({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 180 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 12H72M108 12H170"
        stroke="#A8B8A0"
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M90 20C90 20 81 14 81 8.5C81 5.5 83.5 3.5 86 3.5C87.8 3.5 89.2 4.5 90 5.8C90.8 4.5 92.2 3.5 94 3.5C96.5 3.5 99 5.5 99 8.5C99 14 90 20 90 20Z"
        fill="#E8D5D0"
        stroke="#7D9275"
        strokeWidth="1.2"
      />
    </svg>
  );
}
