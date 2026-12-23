import React, { useId, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
  MotionValue,
} from "motion/react";

interface WaveProps {
  children: React.ReactNode;
  viewBox: string;
  colors: string[];
  /** Скорость (количество полных волн в секунду) */
  speed?: number;
  /** Количество одновременно видимых волн от центра до края */
  wavesSize?: number;
  maxRadius?: number;
}
interface Wave {
  color: string,
}

function createWaves(colors: string[], size: number, max: number) {
  const count = max / size;
  return Array.from({ length: Math.ceil(max / size) }, (_, index) => {
    console.log(colors[index % colors.length]);
    return colors[index % colors.length];
  })
}

export function Wave({
  children,
  viewBox,
  colors,
  speed = 30,
  wavesSize = 14,
  maxRadius = 600,
}: WaveProps) {

  const [wavesColor] = useState(() => createWaves(colors, wavesSize, maxRadius));

  return (
    <div className="relative w-full h-full">
      <svg className="absolute inset-0" viewBox={viewBox}>
        <defs>
          <clipPath id="mask">
            {children}
          </clipPath>
        </defs>

        {wavesColor.map((color, index) => {
          return (
            <>
              <motion.circle
                clip-path="url(#mask)"
                cx="50%" cy="50%"

                initial={{ r: 0 }}
                animate={{ r: 100 }}
                transition={{
                  duration: speed,
                  ease: "linear",
                  repeat: Infinity,
                  // delay: -(index / (wavesSize / 2)),
                  delay: -(speed / wavesColor.length) * index,
                }}

                vectorEffect="non-scaling-stroke"
                fill="none"
                stroke={color}
                strokeWidth={wavesSize + 2}
              />
            </>
          )
        })}
      </svg>
    </div>
  )
}

