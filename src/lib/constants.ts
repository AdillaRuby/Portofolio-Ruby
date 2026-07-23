import type { Project, Certificate, Skill, EducationItem, ExperienceItem, NavLink } from '@/types'
import makeupImg from '@/assets/projects/makeup.png'
import platziImg from '@/assets/projects/platzi.png'
import absensiImg from '@/assets/projects/absensi.png'
import tixidImg from '@/assets/projects/tixid.png'
import solarSystemImg from '@/assets/projects/solarsystem.png'
import familyFinanceImg from '@/assets/projects/familyfinance.png'
import sdLogo from '@/assets/schools/sd.png'
import smpLogo from '@/assets/schools/smp.png'
import smkLogo from '@/assets/schools/smk.png'

// ─── Navigation ───────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: 'Tentang', href: 'tentang' },
  { label: 'Skill', href: 'skill' },
  { label: 'Project', href: 'project' },
  { label: 'Sertifikat', href: 'sertifikat' },
  { label: 'Kontak', href: 'kontak' },
]

// ─── Skills (Marquee) ─────────────────────────────────────────────────
// Strict: ONLY these skills are listed (no Next.js/TypeScript/GSAP/Framer/Lenis)

export const SKILLS_ROW1: Skill[] = [
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: '#61dafb', category: 'Frontend' },
  { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', color: '#38bdf8', category: 'Frontend' },
  { name: 'Three.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg', color: '#ffffff', category: '3D' },
  { name: 'Zustand', logo: 'https://zustand-demo.pmnd.rs/favicon.ico', color: '#f97316', category: 'State' },
  { name: 'Zod', logo: 'https://zod.dev/logo.svg', color: '#3068B7', category: 'Forms' },
  { name: 'Vercel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg', color: '#ffffff', category: 'Deployment' },
]

export const SKILLS_ROW2: Skill[] = [
  { name: 'React Three Fiber', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg', color: '#61dafb', category: '3D' },
  { name: 'Lucide React', logo: 'https://lucide.dev/logo.light.svg', color: '#f8f8f8', category: 'Frontend' },
  { name: 'Radix UI', logo: 'https://raw.githubusercontent.com/radix-ui/website/main/public/favicon/favicon.png', color: '#7c3aed', category: 'Frontend' },
  { name: 'React Hook Form', logo: 'https://react-hook-form.com/images/logo/react-hook-form-logo-only.png', color: '#ec5990', category: 'Forms' },
  { name: 'Drei', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg', color: '#9ca3af', category: '3D' },
  { name: 'Shadcn UI', logo: 'https://ui.shadcn.com/favicon.ico', color: '#ffffff', category: 'Frontend' },
]

// ─── Projects ─────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: 'family-finance',
    title: 'Family Finance',
    desc: 'Aplikasi manajemen keuangan keluarga dengan fitur tracking pemasukan, pengeluaran, kategori transaksi, visualisasi trend keuangan, dan insight untuk membantu mengelola budget keluarga.',
    tech: ['React', 'Next.js', 'TypeScript'],
    category: 'React',
    image: familyFinanceImg,
    github: '#',
    demo: 'https://family-finance-delta-jet.vercel.app/',
    featured: true,
  },
  {
    id: 'solar-system',
    title: 'Solar System',
    desc: 'Interactive 3D Explorer untuk menjelajahi tata surya dengan visualisasi planet yang interaktif. Klik planet untuk explore, scroll untuk zoom, dan drag untuk navigasi. Built dengan Three.js dan WebGL.',
    tech: ['React', 'Three.js', 'WebGL'],
    category: 'React',
    image: solarSystemImg,
    github: '#',
    demo: 'https://solar-system-pearl-omega.vercel.app',
    featured: true,
  },
  {
    id: 'makeup-shop',
    title: 'Makeup Shop',
    desc: 'Toko makeup online dengan fitur keranjang belanja, wishlist, filter brand, dan pencarian produk menggunakan Makeup API.',
    tech: ['React', 'API', 'CSS'],
    category: 'React',
    image: makeupImg,
    github: 'https://github.com/adillaruby/makeup-three',
    demo: 'https://makeup-shop-mu.vercel.app',
    featured: true,
  },
  {
    id: 'platzi-store',
    title: 'Platzi Fake Store',
    desc: 'Toko online menggunakan Platzi Fake Store API dengan fitur browse produk, kategori, keranjang belanja, dan tampilan detail produk.',
    tech: ['React', 'API'],
    category: 'React',
    image: platziImg,
    github: '#',
    demo: 'https://platzi-fake-store-rosy.vercel.app',
  },
  {
    id: 'absensi',
    title: 'Sistem Absensi Pegawai',
    desc: 'Aplikasi absensi pegawai berbasis web dengan fitur check-in/check-out, rekap kehadiran, dan manajemen data karyawan.',
    tech: ['Laravel', 'MySQL'],
    category: 'Laravel',
    image: absensiImg,
    github: '#',
    demo: '#',
  },
  {
    id: 'tixid',
    title: 'Tixid',
    desc: 'Platform pembelian tiket event online dengan fitur pencarian event, pemesanan tiket, dan manajemen transaksi.',
    tech: ['Laravel', 'MySQL'],
    category: 'Laravel',
    image: tixidImg,
    github: '#',
    demo: '#',
  },
]

export const PROJECT_FILTERS = ['Semua', 'React', 'Laravel', 'Three.js', 'Next.js', 'API', 'MySQL']

// ─── Certificates ─────────────────────────────────────────────────────

export const CERTIFICATES: Certificate[] = [
  { id: 'earn-it', title: 'Earn it! Accept it! Share it!', issuer: 'IBM SkillsBuild', year: 'Okt 2024', image: '/certs/Earn it! Accept it! Share it!.png' },
  { id: 'web-dev', title: 'Web Development Basics', issuer: 'IBM SkillsBuild', year: 'Okt 2024', image: '/certs/Web Development Basics.png' },
  { id: 'credly', title: 'Create a Credly Account', issuer: 'IBM SkillsBuild', year: 'Okt 2024', image: '/certs/Create a Credly account.png' },
  { id: 'k3', title: 'Keselamatan dan Kesehatan Kerja', issuer: 'ILO — International Labour Organization', year: 'Agu 2024', image: '/certs/Sertifikat K3.png' },
  { id: 'dasar-web', title: 'Belajar Dasar Pemrograman Web', issuer: 'Dicoding Indonesia', year: 'Okt 2024', image: '/certs/Dasar Pemograman.png' },
  { id: 'dasar-js', title: 'Belajar Dasar Pemrograman JavaScript', issuer: 'Dicoding Indonesia', year: 'Jan 2025', image: '/certs/Belajar Dasar Pemrograman JavaScript.png' },
]

// ─── Education ────────────────────────────────────────────────────────

export const EDUCATION: EducationItem[] = [
  { level: 'SD', school: 'SDIT Al-Fatih', period: '2015 – 2021', logo: sdLogo },
  { level: 'SMP', school: 'SMPN 1 Cigombong', period: '2021 – 2024', logo: smpLogo },
  { level: 'SMK', school: 'SMK Wikrama Bogor', period: '2024 – Sekarang', logo: smkLogo },
]

// ─── Experience ───────────────────────────────────────────────────────

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Frontend Developer',
    company: 'Freelance / Independent',
    period: '2024 – Sekarang',
    description: 'Membangun aplikasi web frontend modern menggunakan React, Tailwind CSS, dan Next.js. Fokus pada performa, aksesibilitas, dan pengalaman pengguna yang luar biasa.',
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    type: 'work',
  },
  {
    role: 'Fullstack Developer Student',
    company: 'SMK Wikrama Bogor',
    period: '2024 – Sekarang',
    description: 'Belajar dan menguasai pengembangan web fullstack, mulai dari desain UI/UX, frontend React, hingga backend Laravel dan database MySQL.',
    tech: ['Laravel', 'MySQL', 'React', 'Flutter'],
    type: 'organization',
  },
]

// ─── GSAP Animation Defaults ──────────────────────────────────────────

export const GSAP_EASE = 'power3.out'
export const GSAP_DURATION = 0.8
export const GSAP_STAGGER = 0.15
