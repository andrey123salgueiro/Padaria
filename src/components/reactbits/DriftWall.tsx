import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export interface DriftTile {
  src: string;
  alt: string;
}

interface DriftWallProps {
  tiles: DriftTile[];
  columns?: number;
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  radius?: number;
  tilt?: number;
  turn?: number;
  roll?: number;
  perspective?: number;
  depth?: number;
  speed?: number;
  direction?: 'up' | 'down';
  variance?: number;
  parallax?: number;
  pauseOnHover?: boolean;
  lift?: number;
  fade?: number;
  dim?: number;
  overlayColor?: string;
  className?: string;
}

export function DriftWall({
  tiles,
  columns = 6,
  tileWidth = 210,
  tileHeight = 148,
  gap = 18,
  radius = 16,
  tilt = 15,
  turn = -13,
  roll = -3,
  perspective = 1200,
  depth = 100,
  speed = 32,
  direction = 'up',
  variance = 0.42,
  parallax = 0.55,
  pauseOnHover = false,
  lift = 42,
  fade = 0.65,
  dim = 0.58,
  overlayColor = 'rgba(246, 234, 224, 0.38)',
  className = '',
}: DriftWallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const [hoveredTile, setHoveredTile] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const columnData = useMemo(() => {
    const safeTiles = tiles.length > 0 ? tiles : [];
    return Array.from({ length: columns }, (_, colIdx) => {
      const colDir: 'up' | 'down' =
        colIdx % 2 === 0 ? direction : direction === 'up' ? 'down' : 'up';
      const factor = 1 + (((colIdx % 3) - 1) * variance) / 1.5;
      const colSpeed = Math.max(12, speed * factor);
      const countPerLoop = Math.max(4, safeTiles.length);
      const loopTiles = Array.from({ length: countPerLoop }, (__, idx) => {
        return safeTiles[(idx + colIdx * 2) % safeTiles.length];
      });
      return {
        colIdx,
        colDir,
        colSpeed,
        loopTiles,
        cycleHeight: countPerLoop * (tileHeight + gap),
      };
    });
  }, [tiles, columns, direction, variance, speed, tileHeight, gap]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const offsets = columnData.map((col, idx) => (idx * 73) % Math.max(col.cycleHeight, 1));

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!(pauseOnHover && isHoveredRef.current)) {
        columnData.forEach((col, idx) => {
          if (col.cycleHeight <= 0) return;
          offsets[idx] = (offsets[idx] + col.colSpeed * dt) % col.cycleHeight;
          const y =
            col.colDir === 'up'
              ? -offsets[idx]
              : -col.cycleHeight + offsets[idx];
          const el = trackRefs.current[idx];
          if (el) {
            el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
          }
        });
      }

      if (stageRef.current) {
        pointerCurrent.current.x += (pointerTarget.current.x - pointerCurrent.current.x) * 0.08;
        pointerCurrent.current.y += (pointerTarget.current.y - pointerCurrent.current.y) * 0.08;

        const rx = tilt - pointerCurrent.current.y * parallax * 10;
        const ry = turn + pointerCurrent.current.x * parallax * 10;
        stageRef.current.style.transform = `translate3d(0, 0, -${depth}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${roll}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [columnData, shouldReduceMotion, pauseOnHover, tilt, turn, roll, depth, parallax]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current || parallax <= 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerTarget.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerTarget.current = { x: 0, y: 0 };
    isHoveredRef.current = false;
    setHoveredTile(null);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full w-full overflow-hidden select-none ${className}`}
      style={{ perspective: `${perspective}px` }}
      aria-hidden="true"
    >
      {/* 3D Perspective Wall Stage */}
      <div
        ref={stageRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(0, 0, -${depth}px) rotateX(${tilt}deg) rotateY(${turn}deg) rotateZ(${roll}deg)`,
        }}
      >
        <div
          className="flex items-start"
          style={{
            gap: `${gap}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {columnData.map((col, colIndex) => (
            <div
              key={col.colIdx}
              ref={(el) => {
                trackRefs.current[colIndex] = el;
              }}
              className="flex flex-col will-change-transform"
              style={{
                width: `${tileWidth}px`,
                gap: `${gap}px`,
                transformStyle: 'preserve-3d',
              }}
            >
              {[...col.loopTiles, ...col.loopTiles].map((tile, tileIdx) => {
                const key = `${col.colIdx}-${tileIdx}`;
                const isTileHovered = hoveredTile === key;
                return (
                  <div
                    key={key}
                    onMouseEnter={() => setHoveredTile(key)}
                    onMouseLeave={() => setHoveredTile(null)}
                    className="relative overflow-hidden border border-[#3D2C24]/10 bg-[#EFE4D6] shadow-sm transition-[transform,opacity] duration-300 ease-out"
                    style={{
                      width: `${tileWidth}px`,
                      height: `${tileHeight}px`,
                      borderRadius: `${radius}px`,
                      opacity: isTileHovered ? 0.96 : dim,
                      transform: isTileHovered
                        ? `translate3d(0, 0, ${lift}px) scale(1.04)`
                        : 'translate3d(0, 0, 0px)',
                    }}
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        backgroundColor: overlayColor,
                        opacity: isTileHovered ? 0 : 1,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Edge Dissolve Gradient (fade) */}
      {fade > 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, rgba(246, 234, 224, ${Math.min(0.95, fade)}) 0%, transparent 18%, transparent 82%, rgba(246, 234, 224, ${Math.min(0.95, fade)}) 100%)`,
          }}
        />
      )}
    </div>
  );
}
