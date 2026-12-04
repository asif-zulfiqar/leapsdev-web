"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type MotionProps } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Magic UI word-rotate, adapted:
 * - renders spans (it sits inside the page's H1; the original rendered its own <h1>)
 * - first word is server-rendered without an entrance animation
 * - reduced motion: no rotation, the first word stays
 * Screen readers should get the full sentence elsewhere; mark this aria-hidden.
 */
interface WordRotateProps {
  words: string[];
  duration?: number;
  motionProps?: MotionProps;
  className?: string;
  wrapperClassName?: string;
}

export function WordRotate({
  words,
  duration = 2600,
  motionProps = {
    initial: { opacity: 0, y: "60%" },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: "-60%" },
    transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] },
  },
  className,
  wrapperClassName,
}: WordRotateProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), duration);
    return () => clearInterval(id);
  }, [words, duration, reduced]);

  return (
    <span className={cn("inline-block overflow-hidden py-[0.08em]", wrapperClassName)}>
      <AnimatePresence mode="wait" initial={false}>
        {/* Styling goes on an inner span: Chrome can drop background-clip:text (gradient words)
            on the element that is itself promoted to a compositor layer by the animation. */}
        <motion.span key={words[index]} className="inline-block" {...motionProps}>
          <span className={cn("inline-block", className)}>{words[index]}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
