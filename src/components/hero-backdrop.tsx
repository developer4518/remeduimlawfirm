"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 110]);
  return (
    <div ref={ref} className="justice-backdrop" aria-hidden="true">
      <motion.div
        className="justice-backdrop-image"
        style={{ y: reduced ? 0 : y }}
      >
        <Image
          src="/images/lady-justice.png"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
        />
      </motion.div>
    </div>
  );
}
