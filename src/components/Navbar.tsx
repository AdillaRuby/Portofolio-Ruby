'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconMoon, IconSun, IconDownload, IconX } from './Icons'
import { NAV_LINKS } from '@/lib/constants'
import { usePortfolioStore } from '@/store/usePortfolioStore'
import { useNavbarScroll } from '@/hooks/useGsap'
import { scrollToSection } from '@/lib/utils'
import GooeyNav from './ui/GooeyNav'

export default function Navbar() {
  const { theme, toggleTheme } = usePortfolioStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useNavbarScroll(theme)

  const handleNav = (href: string) => {
    scrollToSection(href)
    setMenuOpen(false)
  }

  const handleGooeyNavClick = (item: { label: string; href: string }) => {
    scrollToSection(item.href)
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-lg font-bold tracking-tight transition-colors hover:opacity-80"
          style={{ color: 'var(--text)' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Adilla<span style={{ color: 'var(--accent-blue)' }}>.</span>
        </motion.button>

        {/* Desktop Links - GooeyNav */}
        <div className="hidden md:block">
          <GooeyNav
            items={NAV_LINKS}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={0}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            onItemClick={handleGooeyNavClick}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full transition-colors"
            style={{ color: 'var(--text-secondary)' }}
            aria-label={theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {theme === 'dark' ? <IconSun size={17} /> : <IconMoon size={17} />}
          </motion.button>

          {/* CV Download */}
          <motion.a
            href="/cv.pdf"
            download
            className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
            style={{ background: 'var(--accent)', color: 'var(--bg)' }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Download CV"
          >
            <IconDownload size={14} />
            <span>CV</span>
          </motion.a>

          {/* Mobile hamburger */}
          <motion.button
            className="md:hidden p-2 rounded-full transition-colors"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {menuOpen ? (
              <IconX size={20} />
            ) : (
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden border-t"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            <ul className="flex flex-col p-4 gap-1" role="list">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <button
                    onClick={() => handleNav(link.href)}
                    className="w-full text-left px-4 py-3 text-sm rounded-lg transition-all hover:bg-[var(--accent-soft)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <li className="pt-2">
                <a
                  href="/cv.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-3 text-sm rounded-lg font-medium"
                  style={{ background: 'var(--accent)', color: 'var(--bg)' }}
                  onClick={() => setMenuOpen(false)}
                >
                  <IconDownload size={14} />
                  Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
