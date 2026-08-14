import { useMemo } from "react";

interface EmberFieldProps {
  count?: number;
  className?: string;
}

/** Ambient orange ember particles drifting upward. Pure CSS, no JS loop. */
export const EmberField = ({ count = 30, className = "" }: EmberFieldProps) => {
  const embers = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = 2 + Math.random() * 4;
        return {
          key: i,
          left: `${Math.random() * 100}%`,
          bottom: `-${Math.random() * 30}px`,
          size,
          duration: 6 + Math.random() * 8,
          delay: Math.random() * 8,
          drift: `${(Math.random() - 0.5) * 80}px`,
        };
      }),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {embers.map((e) => (
        <span
          key={e.key}
          className="ember"
          style={{
            left: e.left,
            bottom: e.bottom,
            width: e.size,
            height: e.size,
            animationDuration: `${e.duration}s`,
            animationDelay: `${e.delay}s`,
            // @ts-expect-error CSS custom prop
            "--drift": e.drift,
          }}
        />
      ))}
    </div>
  );
};
