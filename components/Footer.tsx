'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-ink-surface border-t border-white/5">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 py-20 sm:py-28">
        {/* Top: CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-20 text-center"
        >
          <p className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/40 mb-6">
            05 — Contact
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extralight tracking-wide text-sand-light">
            Begin Your Escape
          </h2>

          <a
            href="#hero"
            className="group mt-10 inline-flex items-center gap-4 rounded-full border border-white/20 px-8 py-4 transition-all duration-500 hover:border-sand-light/50 hover:bg-white/5"
          >
            <span className="text-xs font-mono tracking-ultra-wide uppercase text-sand-light">
              Book Now
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:border-sand-light/50 group-hover:bg-sand-light/10">
              <ArrowUpRight className="h-4 w-4 text-sand-light" strokeWidth={1.5} />
            </span>
          </a>
        </motion.div>

        {/* Middle: Contact details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-4 w-4 text-sand-dim/50" strokeWidth={1.2} />
              <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
                Address
              </span>
            </div>
            <p className="text-sm font-light text-sand-light/70 leading-relaxed">
              Theresa Property LLP
              <br />
              Forest Reserve Road
              <br />
              Coastal District, India
            </p>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Phone className="h-4 w-4 text-sand-dim/50" strokeWidth={1.2} />
              <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
                Reservations
              </span>
            </div>
            <a href="tel:+910000000000" className="block text-sm font-light text-sand-light/70 hover:text-sand-light transition-colors">
              +91 00 0000 0000
            </a>
            <a href="tel:+911111111111" className="block text-sm font-light text-sand-light/70 hover:text-sand-light transition-colors mt-1">
              +91 11 1111 1111
            </a>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-4 w-4 text-sand-dim/50" strokeWidth={1.2} />
              <span className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/50">
                Email
              </span>
            </div>
            <a href="mailto:stay@theresaproperty.com" className="block text-sm font-light text-sand-light/70 hover:text-sand-light transition-colors">
              stay@theresaproperty.com
            </a>
            <a href="mailto:events@theresaproperty.com" className="block text-sm font-light text-sand-light/70 hover:text-sand-light transition-colors mt-1">
              events@theresaproperty.com
            </a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5"
        >
          {/* Brand */}
          <p className="text-xs font-light tracking-ultra-wide uppercase text-sand-dim/40">
            © {new Date().getFullYear()} Theresa Property LLP
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-all duration-500 hover:border-sand-light/40 hover:bg-white/5"
              >
                <social.icon
                  className="h-4 w-4 text-sand-dim/50 group-hover:text-sand-light transition-colors"
                  strokeWidth={1.2}
                />
              </a>
            ))}
          </div>

          <p className="text-[10px] font-mono tracking-ultra-wide uppercase text-sand-dim/30">
            A Premier Luxury Escape
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
