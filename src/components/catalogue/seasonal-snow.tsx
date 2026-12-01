import type { CSSProperties } from "react";
import styles from "./seasonal-snow.module.css";

// Valores estables para que la nieve aparezca distribuida desde el primer render.
const snowflakes = Array.from({ length: 90 }, (_, index) => ({
  left: `${(index * 41 + 11) % 101}%`,
  size: `${10 + (index * 7) % 13}px`,
  duration: `${24 + (index * 11) % 17}s`,
  delay: `-${(index * 3.7).toFixed(1)}s`,
  drift: `${(index % 2 ? -1 : 1) * (15 + (index * 7) % 35)}px`,
  opacity: (0.2 + (index % 4) * 0.06).toFixed(2),
  sway: `${8 + index % 7}s`,
  turn: `${(index * 47) % 360}deg`,
}));

export function SeasonalSnow({ variant = "soft" }: { variant?: "soft" | "festive" }) {
  const festive = variant === "festive";
  return (
    <div className={`${styles.snow}${festive ? ` ${styles.festive}` : ""}`} aria-hidden="true" data-season="christmas" data-snow-variant={variant}>
      {snowflakes.slice(0, festive ? 90 : 24).map((flake, index) => (
        <span
          key={index}
          className={styles.flake}
          data-snow-dot={festive && index % 3 !== 0 ? "true" : undefined}
          style={{
            left: flake.left,
            "--snow-size": festive ? `${index % 3 ? 3 + index % 5 : 12 + index % 15}px` : flake.size,
            "--snow-duration": festive ? `${10 + (index * 7) % 19}s` : flake.duration,
            "--snow-delay": flake.delay,
            "--snow-drift": flake.drift,
            "--snow-opacity": festive ? (0.3 + (index % 6) * 0.1).toFixed(2) : flake.opacity,
            "--snow-sway": flake.sway,
            "--snow-turn": flake.turn,
          } as CSSProperties}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" focusable="false">
            <path d="M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7" />
            <path d="m9 5 3 3 3-3m-6 14 3-3 3 3M4.6 10.3l4.1-1.1-1.1-4.1m11.8 8.6-4.1 1.1 1.1 4.1M7.6 18.9l1.1-4.1-4.1-1.1m11.8-8.6-1.1 4.1 4.1 1.1" />
          </svg>
        </span>
      ))}
    </div>
  );
}
