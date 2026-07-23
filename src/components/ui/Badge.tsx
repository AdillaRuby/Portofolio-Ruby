import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'success' | 'muted'
  className?: string
}

const variantStyles = {
  default: 'bg-[var(--accent-soft)] text-[var(--text-secondary)]',
  accent: 'bg-[var(--accent)] text-[var(--bg)]',
  success: 'bg-emerald-500/10 text-emerald-400',
  muted: 'bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border)]',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
