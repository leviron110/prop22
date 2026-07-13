'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Bed, UtensilsCrossed, Leaf } from 'lucide-react';

const experiences = [
  {
    id: 'accommodations',
    number: '01',
    label: 'Accommodations',
    title: 'Luxury Suites & Villas',
    description:
      'Intelligent A-Frame cabins — 200 sq ft of considered design. Dark metal roofs, warm wooden siding, and floor-to-ceiling glass that frames the forest like a living painting.',
    image: '/assets/images/cabins/F2DACAF6-B35A-4147-AE6B-BA42CA7F6AF3.PNG',
    icon: Bed,
  },
  {
    id: 'dining',
    number: '02',
    label: 'Dining',
    title: 'Culinary Experiences',
    description:
      'Open-air dining beneath the canopy. Locally sourced ingredients, seasonal menus, and the gentle sound of the koi pond as your soundtrack.',
    image: '/assets/images/amenities/IMG_7006.jpg',
    icon: UtensilsCrossed,
  },
  {
    id: 'spa',
    number: '03',
    label: 'Spa & Wellness',
    title: 'Holistic Treatments',
    description:
      'Restorative therapies inspired by the surrounding forest. From stone-heated massage to meditation by the serpentine pond — wellness woven into the landscape.',
    image: '/assets/images/ecosystem/IMG_7008.jpg',
    icon: Leaf,
  },
];

function ExperienceRow({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0],
  );

  return (
    <div
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center"
    >
      {/* Background image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={exp.image}
          alt={exp.title}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-ink-deep/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/80 via-ink-deep/30 to-transparent" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto max-w-[1600px] w-full px-6 sm:px-10"
      >
        <div className="max-w-xl">
          {/* Number + label */}
          <div className="mb-6 flex items-center gap-4">
            <span className="text-xs font-mono tracking-ultra-wide text-sand-dim/40">
              {exp.number}
            </span>
            <span className="h-px w-8 bg-sand-dim/30" />
            <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/60">
              {exp.label}
            </span>
          </div>

          {/* Icon */}
          <exp.icon
            className="mb-6 h-8 w-8 text-sand-light/80"
            strokeWidth={1}
          />

          {/* Title */}
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-extralight tracking-wide text-sand-light text-shadow-soft">
            {exp.title}
          </h3>

          {/* Description */}
          <p className="mt-6 text-sm sm:text-base font-light leading-relaxed text-sand-dim/70 max-w-md">
            {exp.description}
          </p>

          {/* Arrow button */}
          <a
            href={`#${exp.id}`}
            className="group mt-10 inline-flex items-center gap-3 text-xs font-mono tracking-ultra-wide uppercase text-sand-light/80 hover:text-sand-light transition-colors"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:border-white/50 group-hover:bg-white/5">
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </span>
            Discover
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="relative">
      {/* Section intro */}
      <div className="relative py-24 px-6 sm:px-10 bg-ink-deep">
        <div className="mx-auto max-w-[1600px]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-12 bg-sand-dim/40" />
            <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
              02 — Our Experiences
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-3xl sm:text-5xl font-extralight tracking-wide text-sand-light"
          >
            Three Worlds, One Retreat
          </motion.h2>
        </div>
      </div>

      {/* Full-screen scroll experience rows */}
      {experiences.map((exp, i) => (
        <ExperienceRow key={exp.id} exp={exp} index={i} />
      ))}
    </section>
  );
}
