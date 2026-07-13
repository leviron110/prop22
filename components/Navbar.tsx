'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const menuItems = [
  { label: 'The Vision', href: '#vision' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Location', href: '#location' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? 'py-4' : 'py-6'
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 flex items-center justify-between">
          {/* Resort name — left */}
          <a
            href="#hero"
            className={`text-xs sm:text-sm font-light tracking-ultra-wide uppercase transition-colors duration-500 ${
              scrolled ? 'text-sand-light' : 'text-sand-light'
            }`}
          >
            Theresa Property LLP
          </a>

          {/* Circular hamburger — right */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all duration-500 hover:border-white/50 hover:bg-white/5"
          >
            <Menu
              className="h-4 w-4 text-sand-light transition-opacity duration-300 group-hover:opacity-70"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 rounded-full border border-white/0 group-hover:border-white/10 group-hover:scale-110 transition-all duration-500" />
          </button>
        </div>
      </motion.header>

      {/* Fullscreen overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[60] bg-ink-deep/95 backdrop-blur-2xl"
          >
            {/* Close button */}
            <div className="absolute top-6 right-6 sm:top-8 sm:right-10">
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all duration-500 hover:border-white/50 hover:bg-white/5"
              >
                <X className="h-4 w-4 text-sand-light" strokeWidth={1.5} />
              </button>
            </div>

            {/* Menu items */}
            <div className="flex h-full flex-col items-center justify-center gap-2">
              {menuItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative py-3 text-3xl sm:text-5xl font-extralight tracking-wide text-sand-light/80 hover:text-sand-light transition-colors duration-300"
                >
                  <span className="relative">
                    {item.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-sand-light/40 transition-all duration-500 group-hover:w-full" />
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Bottom tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50"
            >
              A Premier Luxury Escape
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
