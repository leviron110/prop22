'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Plane, Navigation } from 'lucide-react';

const landmarks = [
  { label: 'Theresa Property LLP', sub: 'The Resort', top: '45%', left: '50%', primary: true },
  { label: 'Nearest Airport', sub: '45 min drive', top: '18%', left: '22%' },
  { label: 'Coastal Bay', sub: '12 km south', top: '72%', left: '68%' },
  { label: 'Forest Reserve', sub: 'Bordering the property', top: '30%', left: '78%' },
  { label: 'Mountain Pass', sub: '30 km north', top: '15%', left: '65%' },
];

export default function LocationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const mapOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section
      id="location"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Aerial background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/ecosystem/BCA2FEF5-18B6-4EB5-8D3C-63F542174F17.PNG"
          alt="Aerial location view"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-ink-deep/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep via-ink-deep/30 to-transparent" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1600px] w-full px-6 sm:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-px w-12 bg-sand-dim/40" />
              <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
                03 — Location & Surroundings
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-3xl sm:text-5xl md:text-6xl font-extralight tracking-wide text-sand-light text-shadow-soft"
            >
              Where Nature
              <br />
              Meets Access
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-8 text-sm sm:text-base font-light leading-relaxed text-sand-dim/70 max-w-md"
            >
 Tucked away in a private forest reserve, Theresa Property LLP feels
              worlds apart — yet remains effortlessly connected. The nearest
              international airport is a scenic 45-minute drive, while the
              coastal bay and mountain pass are close enough for a day excursion.
            </motion.p>

            {/* Transit info */}
            <div className="mt-10 space-y-4">
              {[
                { icon: Plane, label: 'Airport', value: '45 min drive' },
                { icon: Navigation, label: 'Coastal Bay', value: '12 km south' },
                { icon: MapPin, label: 'Forest Reserve', value: 'Bordering property' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15">
                    <item.icon className="h-4 w-4 text-sand-light/70" strokeWidth={1.2} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
                      {item.label}
                    </p>
                    <p className="text-sm font-light text-sand-light/80">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Stylized map */}
          <motion.div
            style={{ opacity: mapOpacity }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative aspect-square rounded-2xl overflow-hidden glass-panel"
          >
            {/* Map background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/ecosystem/IMG_7008.jpg"
              alt="Map"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-ink-deep/40" />

            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Landmarks */}
            {landmarks.map((lm, i) => (
              <motion.div
                key={lm.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 + i * 0.15, type: 'spring' }}
                style={{ top: lm.top, left: lm.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                {/* Pulse */}
                {lm.primary && (
                  <motion.div
                    animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-sand-light"
                    style={{ width: 16, height: 16, margin: -4 }}
                  />
                )}
                <div
                  className={`relative flex items-center justify-center rounded-full border ${
                    lm.primary
                      ? 'h-5 w-5 border-sand-light bg-sand-light/20'
                      : 'h-3 w-3 border-sand-dim/60 bg-sand-dim/10'
                  }`}
                >
                  <div
                    className={`rounded-full ${
                      lm.primary ? 'h-2 w-2 bg-sand-light' : 'h-1 w-1 bg-sand-dim/80'
                    }`}
                  />
                </div>
                {/* Label */}
                <div className={`absolute ${lm.primary ? 'top-6' : 'top-5'} left-1/2 -translate-x-1/2 whitespace-nowrap`}>
                  <p className={`text-[10px] font-mono tracking-wide ${lm.primary ? 'text-sand-light' : 'text-sand-dim/60'}`}>
                    {lm.label}
                  </p>
                  <p className="text-[9px] font-mono text-sand-dim/40">{lm.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
