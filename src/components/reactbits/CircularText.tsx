interface CircularTextProps {
  text: string;
  size?: number;
  className?: string;
}

export function CircularText({ text, size = 108, className = '' }: CircularTextProps) {
  const radius = 40;
  const viewBox = 100;

  return (
    <div
      className={`circular-spin select-none inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${viewBox} ${viewBox}`} className="h-full w-full overflow-visible">
        <defs>
          <path
            id="circular-seal-path"
            d={`M ${viewBox / 2}, ${viewBox / 2} m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text
          fill="currentColor"
          className="text-[8.6px] font-semibold uppercase tracking-[0.22em]"
        >
          <textPath href="#circular-seal-path" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
