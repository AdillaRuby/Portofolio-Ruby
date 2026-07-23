'use client'

import { motion } from 'framer-motion'
import { IconGithub, IconInstagram, IconMail, IconArrowDown } from '@/components/Icons'
import { NAV_LINKS } from '@/lib/constants'
import { scrollToSection } from '@/lib/utils'

const socials = [
  { href: 'https://github.com/adillaruby', icon: IconGithub, label: 'GitHub' },
  { href: 'https://instagram.com/adkasyaa', icon: IconInstagram, label: 'Instagram' },
  { href: 'mailto:adillarubyy@gmail.com', icon: IconMail, label: 'Email' },
]

export default function Footer() {
  return (
    <footer
      className="relative py-12 border-t"
      style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold text-[var(--text)] mb-1">
              Adilla<span style={{ color: 'var(--accent-blue)' }}>.</span>
            </p>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Fullstack Developer · Bogor, Indonesia
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm transition-colors hover:text-[var(--text)]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border transition-all"
                style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                aria-label={label}
                whileHover={{ scale: 1.1, color: 'var(--text)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Adilla Ruby Kasyafani. Built with Next.js, TypeScript, Tailwind CSS, GSAP & Three.js.
          </p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Crafted with passion 💜
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-6 p-3 rounded-full border shadow-lg z-30"
        style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        aria-label="Kembali ke atas"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <IconArrowDown size={16} className="rotate-180" />
      </motion.button>
    </footer>
  )
}
