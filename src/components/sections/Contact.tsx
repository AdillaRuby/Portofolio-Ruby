'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle, MessageSquare } from 'lucide-react'
import { IconMail, IconGithub, IconInstagram, IconSend } from '@/components/Icons'
import { Button } from '@/components/ui/Button'
import { useScrollReveal } from '@/hooks/useGsap'
import { cn } from '@/lib/utils'
import MagicRings from '@/components/ui/MagicRings'
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern'
import type { FormStatus } from '@/types'

const contactSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(100),
  email: z.string().email('Format email tidak valid'),
  subject: z.string().min(3, 'Subjek minimal 3 karakter').max(200),
  message: z.string().min(10, 'Pesan minimal 10 karakter').max(2000),
})

type ContactFormData = z.infer<typeof contactSchema>

const socials = [
  { icon: IconMail, label: 'Email', value: 'adillarubyy@gmail.com', href: 'mailto:adillarubyy@gmail.com' },
  { icon: IconGithub, label: 'GitHub', value: 'github.com/adillaruby', href: 'https://github.com/adillaruby' },
  { icon: MessageSquare, label: 'WhatsApp', value: '0856-9409-6265', href: 'https://wa.me/6285694096265' },
  { icon: IconInstagram, label: 'Instagram', value: '@adkasyaa', href: 'https://instagram.com/adkasyaa' },
]

interface InputFieldProps {
  label: string
  error?: string
  children: React.ReactNode
}

function InputField({ label, error, children }: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] tracking-[0.15em] uppercase font-medium" style={{ color: 'var(--text-muted)' }}>
        {label}
      </label>
      {children}
      {error && (
        <motion.p
          className="text-xs text-red-400 flex items-center gap-1"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AlertCircle size={10} />
          {error}
        </motion.p>
      )}
    </div>
  )
}

const inputClass = cn(
  'w-full px-4 py-3 text-sm transition-all duration-200',
  'bg-transparent border',
  'border-[var(--border)]',
  'text-[var(--text)] placeholder:text-[var(--text-muted)]',
  'focus:outline-none focus:border-[var(--text-secondary)]',
  'rounded-none'
)

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const sectionRef = useScrollReveal({ selector: '.contact-reveal' })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('sending')
    try {
      await emailjs.send(
        'service_ouuglqi',
        'template_dqur09a',
        { from_name: data.name, reply_to: data.email, subject: data.subject, message: data.message },
        'wUmncWuXIpLbfK3w_'
      )
      setStatus('success')
      reset()
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="kontak"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'var(--section-bg)' }}
      aria-label="Kontak"
    >
      <AnimatedGridPattern
        numSquares={60}
        maxOpacity={0.4}
        duration={3.5}
        repeatDelay={0.6}
        className="[mask-image:radial-gradient(900px_circle_at_center,white,transparent)] stroke-zinc-500/15 fill-zinc-500/10 text-zinc-400"
      />

      {/* MagicRings */}
      <div className="absolute inset-0 z-0">
        <MagicRings
          color="#ffffff"
          colorTwo="#555555"
          ringCount={5}
          speed={0.4}
          opacity={0.12}
          blur={12}
          lineThickness={1}
          followMouse={true}
          hoverScale={1.08}
          mouseInfluence={0.15}
          parallax={0.03}
          clickBurst={false}
          attenuation={10}
          baseRadius={0.35}
          radiusStep={0.1}
          scaleRate={0.1}
          noiseAmount={0.06}
          rotation={0}
          ringGap={1.5}
          fadeIn={0.7}
          fadeOut={0.5}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="contact-reveal text-center mb-20">
          <p className="text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--text-muted)' }}>
            — Get In Touch —
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.03em] mb-4" style={{ color: 'var(--text)' }}>
            Let&apos;s Collaborate
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            Punya project menarik? Saya siap membantu mewujudkannya.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          {/* Left: Social Links */}
          <div className="contact-reveal space-y-10">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Saya selalu terbuka untuk peluang baru, kolaborasi, atau sekadar ngobrol tentang teknologi.
            </p>
            <div className="space-y-2">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 border transition-all group"
                    style={{ borderColor: 'var(--border)' }}
                    whileHover={{ x: 4, borderColor: 'var(--text-muted)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <div className="flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.1em] uppercase mb-0.5" style={{ color: 'var(--text-muted)' }}>
                        {s.label}
                      </p>
                      <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                        {s.value}
                      </p>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-reveal">
            {status === 'success' && (
              <motion.div
                className="flex items-center gap-3 p-4 border border-emerald-500/20 text-emerald-400 mb-6"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle size={15} />
                <span className="text-sm">Pesan terkirim! Saya akan segera membalas.</span>
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                className="flex items-center gap-3 p-4 border border-red-500/20 text-red-400 mb-6"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle size={15} />
                <span className="text-sm">Gagal mengirim. Hubungi via email langsung.</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <InputField label="Nama" error={errors.name?.message}>
                <input type="text" placeholder="Nama Anda" className={inputClass} aria-invalid={!!errors.name} {...register('name')} />
              </InputField>

              <InputField label="Email" error={errors.email?.message}>
                <input type="email" placeholder="email@contoh.com" className={inputClass} aria-invalid={!!errors.email} {...register('email')} />
              </InputField>

              <InputField label="Subjek" error={errors.subject?.message}>
                <input type="text" placeholder="Tentang apa?" className={inputClass} aria-invalid={!!errors.subject} {...register('subject')} />
              </InputField>

              <InputField label="Pesan" error={errors.message?.message}>
                <textarea rows={5} placeholder="Ceritakan project Anda..." className={cn(inputClass, 'resize-none')} aria-invalid={!!errors.message} {...register('message')} />
              </InputField>

              <Button type="submit" variant="primary" size="lg" isLoading={status === 'sending'} className="w-full rounded-none">
                <IconSend size={14} />
                Kirim Pesan
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
