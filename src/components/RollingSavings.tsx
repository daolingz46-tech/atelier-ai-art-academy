"use client";

import React from "react";
import { motion } from "framer-motion";
import { APPLE_EASE } from "@/lib/motion";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Inspired by SpaceDesign `motion-number-roll`:
 * - Staggers each digit column by 45ms like a mechanical counter
 * - Strict `tabular-nums` prevents horizontal jitter
 * - Only rolls when value changes (never loops pointlessly)
 */
export function RollingSavings({
  value,
  prefix = "¥",
  className = "",
}: {
  value: number;
  prefix?: string;
  className?: string;
}) {
  const formatted = value.toLocaleString("en-US");
  const chars = formatted.split("");

  let digitColIndex = 0;

  return (
    <span
      className={`inline-flex items-baseline font-mono tabular-nums leading-none ${className}`}
      aria-label={`${prefix}${formatted}`}
    >
      {prefix && <span className="mr-0.5">{prefix}</span>}
      {chars.map((ch, idx) => {
        if (ch < "0" || ch > "9") {
          return (
            <span key={`sep-${idx}`} className="px-[1px]">
              {ch}
            </span>
          );
        }
        const digit = Number(ch);
        const colIdx = digitColIndex++;
        return (
          <span
            key={`col-${colIdx}`}
            className="relative inline-block h-[1em] overflow-hidden align-baseline"
          >
            <motion.span
              initial={false}
              animate={{ y: `${-digit * 10}%` }}
              transition={{
                duration: 0.62,
                delay: colIdx * 0.045,
                ease: APPLE_EASE,
              }}
              className="flex flex-col"
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] leading-[1em]">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
