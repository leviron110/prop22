'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sun, Leaf, Recycle, Heart } from 'lucide-react';

const pillars = [
  {
    icon: Sun,
    title: 'Clean Energy',
    description:
      'Solar-powered cabins and low-energy intelligent lighting throughout the property.',
  },
  {
    icon: Leaf,
    title: 'Reduced Carbon Footprint',
    description:
      'Locally sourced materials, passive cooling design, and zero-waste construction principles.',
  },
  {
    icon: Recycle,
    title: 'Sustainable Practices',
    description:
      'Rainwater harvesting, organic waste composting, and a farm-to-table culinary philosophy.',
  },
  {
    icon: Heart,
    title: 'Supporting Local Communities',
    description:
      'Employing from neighboring villages, partnering with local artisans, and funding forest conservation.',
  },
];

export default function SustainabilitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section
      id="sustainability"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Lush nature background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/amenities/IMG_6778.PNG"
          alt="Lush nature"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-ink-deep/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-deep via-ink-deep/50 to-ink-deep" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1600px] w-full px-6 sm:px-10 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-sand-dim/40" />
          <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
            04 — Sustainability & Community
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extralight tracking-wide text-sand-light text-shadow-soft max-w-2xl"
        >
          In Harmony With
          <br />
          The Land We Inhabit
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-8 text-sm sm:text-base font-light leading-relaxed text-sand-dim/70 max-w-xl"
        >
          Luxury and responsibility are not opposites. Every decision at Theresa
          Property LLP is measured against its impact on the forest, the water,
          and the communities that call this region home.
        </motion.p>

        {/* Pillars grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="glass-panel rounded-xl p-6 transition-all duration-500 hover:bg-white/[0.07]"
            >
              <pillar.icon
                className="h-7 w-7 text-sand-light/80 mb-5"
                strokeWidth={1}
              />
              <h3 className="text-base font-light tracking-wide text-sand-light mb-3">
                {pillar.title}
              </h3>
              <p className="text-xs font-light leading-relaxed text-sand-dim/60">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
