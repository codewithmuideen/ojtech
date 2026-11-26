"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/**
 * Counts from 0 to the numeric part of `value` when scrolled into view,
 * keeping any prefix/suffix (e.g. "15+", "100%"). Renders the final value
 * on the server so the number is always readable without JavaScript.
 */
export function CountUp({ value, duration = 1.6 }: { value: string; duration?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (!match || !inView || reduce) return;
    const [, pre, num, post] = match;
    const target = parseFloat(num);
    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${pre}${Math.round(v)}${post}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
