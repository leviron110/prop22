'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function VisionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  const words = 'THERESA PROPERTY LLP IS A PREMIER LUXURY ESCAPE AND NATURE RETREAT'.split(' ');

  return (
    <section
      id="vision"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image — sweeping resort grounds */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/hero/5CA7D312-6423-43A6-9C95-92D869CFE3C6.PNG"
          alt="Resort grounds"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-ink-deep/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-deep via-ink-deep/40 to-ink-deep" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 py-24">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-10 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-sand-dim/40" />
          <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
            01 — The Vision
          </span>
        </motion.div>

        {/* Large overlay text — word by word reveal */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight tracking-wide leading-[1.2] text-sand-light text-shadow-soft">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.8,
                delay: i * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 max-w-xl text-sm sm:text-base font-light leading-relaxed text-sand-dim/70"
        >
          Nestled between lush tropical canopy and still waters, Theresa Property
          LLP is a sanctuary designed for those who seek stillness without
          sacrificing luxury. Every detail — from the architecture to the
          landscape — is crafted to create unforgettable memories rooted in
          hospitality, relaxation, and a deep connection to nature.
        </motion.p>
      </div>
    </section>
  );
}
