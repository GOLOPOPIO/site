import { motion } from "motion/react";

type ConcentricWavesProps = {
  count?: number;
  duration?: number;
  size?: number;
  color?: string;
};

export function ConcentricWaves({
  count = 3,
  duration = 2.4,
  size = 96,
  color = "rgba(56, 189, 248, 0.65)",
}: ConcentricWavesProps) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute inset-0 rounded-full border"
          style={{ borderColor: color }}
          initial={{ scale: 0.35, opacity: 0.85 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "easeOut",
            delay: (duration / count) * i,
          }}
        />
      ))}
    </div>
  );
}

