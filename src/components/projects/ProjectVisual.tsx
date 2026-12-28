'use client'
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

type ProjectVisualProps = {
  image: string;
  alt: string;
};

export default function ProjectVisual({ image, alt }: ProjectVisualProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="overflow-hidden rounded-xl border border-white/10 bg-zinc-950 shadow-2xl"
      whileHover={
        shouldReduceMotion ? undefined : { y: -6, scale: 1.01 }
      }
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Browser toolbar */}
      <div className="relative flex items-center justify-between bg-zinc-900 px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>

        <span className="absolute left-1/2 -translate-x-1/2 text-xs text-zinc-400">
          https://khattri.bank.in
        </span>
      </div>

      {/* Project screenshot */}
      <div className="relative w-full overflow-hidden bg-zinc-950">
        <Image
          src={image}
          alt={alt}
          width={1440}
          height={900}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-auto w-full object-cover"
        />
      </div>
    </motion.div>
  );
}

