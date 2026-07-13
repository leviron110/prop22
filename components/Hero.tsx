'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-ink-deep"
    >
      {/* Background image with parallax + slow zoom */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/hero/5CA7D312-6423-43A6-9C95-92D869CFE3C6.PNG"
          alt="Theresa Property LLP — Aerial View"
          className="h-full w-full object-cover object-center"
          draggable={false}
        />
      </motion.div>

      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/50 via-ink-deep/20 to-ink-deep" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/60 via-transparent to-ink-deep/30" />

      {/* Film grain */}
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Centered logo + tagline */}
      <motion.div
        style={{ y: textY, opacity: overlayOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extralight tracking-ultra-wide uppercase text-sand-light text-shadow-soft">
            Theresa Property
          </h1>
          <p className="mt-4 text-[10px] sm:text-xs font-mono tracking-ultra-wide uppercase text-sand-dim/60">
            LLP · Luxury Nature Retreat
          </p>
        </motion.div>
      </motion.div>

      {/* Swipe down indicator */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50"
        >
          Swipe Down
        </motion.span>
        <div className="relative h-12 w-px bg-white/10 overflow-hidden">
          <motion.div
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top' }}
            className="absolute inset-0 bg-sand-light/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
