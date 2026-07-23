'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="text-3xl font-bold text-[var(--text)]">Terjadi Kesalahan</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {error.message || 'Terjadi kesalahan sistem. Silakan coba lagi.'}
        </p>
        <button
          onClick={() => reset()}
          className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  )
}
