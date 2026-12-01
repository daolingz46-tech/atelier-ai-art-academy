"use client";

import React, { useRef } from "react";

/**
 * Updates CSS pointer coordinates directly on the DOM node (zero React re-renders)
 * so desktop glass cards catch a silky VisionOS-like specular highlight.
 */
export function useLiquidSheen() {
  const ref = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return { ref, onPointerMove };
}
