'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: 'var(--bg)' }}
      aria-label="Halaman tidak ditemukan"
    >
      {/* Gradient number */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-8"
      >
        <span
          className="text-[10rem] md:text-[14rem] font-bold leading-none select-none"
          style={{
            background: 'linear-gradient(135deg, #818cf8, #a78bfa, #67e8f9)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          aria-hidden="true"
        >
          404
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1 className="text-2xl md:text-4xl font-bold text-[var(--text)] mb-4">
          Halaman tidak ditemukan
        </h1>
        <p className="text-base md:text-lg text-[var(--text-secondary)] mb-10 max-w-md">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium transition-all hover:opacity-90"
            style={{ background: 'var(--accent)', color: 'var(--bg)' }}
          >
            <Home size={16} />
            Kembali ke Beranda
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium border transition-all hover:border-[var(--accent)]"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            <ArrowLeft size={16} />
            Kembali
          </button>
        </div>
      </motion.div>
    </main>
  )
}
