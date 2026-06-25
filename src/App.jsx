import { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight, Phone, Menu, X, Scissors, Activity,
  Zap, Heart, ShieldCheck, Award, CheckCircle2, Upload,
  Trash2, MessageCircle, ChevronRight, Sparkles,
  Layers, Star
} from 'lucide-react'

function Instagram({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )
}

gsap.registerPlugin(ScrollTrigger)

const PHONE = '77775906553'
const PHONE_DISPLAY = '+7 (777) 590-65-53'
const WHATSAPP_URL = `https://wa.me/${PHONE}`
const INSTAGRAM_URL = 'https://instagram.com/elanclinic_astana'

const NAV_LINKS = [
  { label: 'Главная', href: '#home' },
  { label: 'Услуги', href: '#services' },
  { label: 'Процесс', href: '#process' },
  { label: 'О клинике', href: '#trust' },
  { label: 'Контакты', href: '#contact' },
]

const SERVICES = [
  { icon: Activity, title: 'УЗИ-диагностика', text: 'Точная ультразвуковая визуализация для безопасного планирования операции и диагностики.' },
  { icon: Layers, title: 'Липоскульптура', text: 'Тонкая коррекция контуров тела с акцентом на эстетический результат и природные пропорции.' },
  { icon: Zap, title: 'Липосакция', text: 'Безопасное удаление локальных жировых отложений с минимальным периодом восстановления.' },
  { icon: Scissors, title: 'Абдоминопластика', text: 'Подтяжка живота — формирование упругого и красивого контура абдоминальной зоны.' },
  { icon: Heart, title: 'Маммопластика', text: 'Профессиональная коррекция и эстетическое улучшение формы груди.' },
  { icon: Sparkles, title: 'Консультация хирурга', text: 'Персональная встреча с врачом: анализ запроса, планирование процедуры, ответы на вопросы.' },
]

// CountUp
function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          const e = 1 - Math.pow(1 - p, 3)
          setCount(Math.floor(e * end))
          if (p < 1) requestAnimationFrame(tick)
          else setCount(end)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [end, duration])
  return <span ref={ref}>{count}{suffix}</span>
}

// Signature animation — Sparkle for beauty/clinic
function SparkleAnim() {
  const [statusIdx, setStatusIdx] = useState(0)
  const statuses = ['Консультация открыта', 'Подготовка к процедуре', 'В процессе', 'Сияющий результат']
  useEffect(() => {
    const id = setInterval(() => setStatusIdx(i => (i + 1) % 4), 2400)
    return () => clearInterval(id)
  }, [])

  const drops = [
    { left: '18%', delay: '0s', dur: '2.4s' },
    { left: '30%', delay: '0.4s', dur: '2.8s' },
    { left: '44%', delay: '0.8s', dur: '2.2s' },
    { left: '58%', delay: '0.2s', dur: '3s' },
    { left: '72%', delay: '1s', dur: '2.6s' },
    { left: '84%', delay: '1.4s', dur: '2.3s' },
    { left: '25%', delay: '0.6s', dur: '2.9s' },
  ]

  return (
    <div className="relative h-44 rounded-2xl overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#FFF8F4 0%,#F5E6D8 70%,#EDD4C0 100%)' }}>
      {/* Vanity bar */}
      <svg viewBox="0 0 200 18" className="absolute top-0 left-0 w-full">
        <rect x="0" y="6" width="200" height="4" rx="2" fill="#D8B899" />
        <circle cx="30" cy="8" r="5" fill="#F5D4B0" stroke="#C9A87A" strokeWidth="1.2" />
        <circle cx="170" cy="8" r="5" fill="#F5D4B0" stroke="#C9A87A" strokeWidth="1.2" />
        <rect x="88" y="4" width="24" height="8" rx="4" fill="#C9A87A" opacity="0.55" />
      </svg>

      {/* Falling sparkles */}
      {drops.map((d, i) => (
        <div key={i} className="absolute top-4" style={{ left: d.left, animation: `sparkle-fall ${d.dur} ${d.delay} ease-in infinite` }}>
          <svg viewBox="0 0 20 20" width="13" height="13">
            <defs>
              <linearGradient id={`sg${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E8C89A" />
                <stop offset="100%" stopColor="#B8956A" />
              </linearGradient>
            </defs>
            <path d="M10 1 L11.5 8.5 L19 10 L11.5 11.5 L10 19 L8.5 11.5 L1 10 L8.5 8.5 Z" fill={`url(#sg${i})`} />
          </svg>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border border-primary/30"
            style={{ animation: `sparkle-ripple 1s ${d.delay} ease-out infinite` }} />
        </div>
      ))}

      {/* Mirror surface */}
      <svg viewBox="0 0 200 10" className="absolute bottom-10 left-0 w-full">
        <line x1="10" y1="5" x2="190" y2="5" stroke="#C9A87A" strokeWidth="1" opacity="0.45" />
        {[35, 65, 100, 135, 165].map(x => (
          <ellipse key={x} cx={x} cy="5" rx="3" ry="1.5" fill="#D8C7B0" opacity="0.55" />
        ))}
      </svg>

      {/* Status */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/55 backdrop-blur-sm border-t border-primary/10 px-3 py-1.5 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary ring-pulse flex-shrink-0" />
        <span key={statusIdx} className="font-mono text-[10px] text-ink/65 truncate"
          style={{ animation: 'sparkle-fadein 0.4s ease' }}>
          {statuses[statusIdx]}
        </span>
      </div>
    </div>
  )
}

// Card Shuffler
function CardShuffler() {
  const cards = [
    { title: 'Липосакция', sub: 'Контурная коррекция', badge: 'Популярно', pct: 72 },
    { title: 'Маммопластика', sub: 'Эстетика груди', badge: 'Рекомендуем', pct: 60 },
    { title: 'Абдоминопластика', sub: 'Подтяжка живота', badge: 'Запись открыта', pct: 85 },
  ]
  const [front, setFront] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setFront(f => (f + 1) % 3), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-44 flex items-center justify-center">
      {cards.map((c, i) => {
        const pos = (i - front + 3) % 3
        const z = [30, 20, 10][pos]
        const sc = [1, 0.94, 0.88][pos]
        const y = [0, 8, 16][pos]
        const op = [1, 0.6, 0.35][pos]
        return (
          <div key={i} className="absolute w-full transition-all duration-700 ease-in-out"
            style={{ zIndex: z, transform: `scale(${sc}) translateY(${y}px)`, opacity: op }}>
            <div className="bg-surface border border-divider rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-sm font-semibold text-ink">{c.title}</span>
                <span className="text-[10px] font-mono bg-primary/10 text-primary px-2 py-0.5 rounded-full">{c.badge}</span>
              </div>
              <p className="text-xs text-muted mb-3">{c.sub}</p>
              <div className="h-1 rounded bg-divider overflow-hidden">
                <div className="h-full rounded bg-primary transition-all duration-700" style={{ width: pos === 0 ? `${c.pct}%` : '30%' }} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Booking Scheduler
function BookingScheduler() {
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт']
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i = (i + 1) % 6
      if (i === 0) { setSelected(null); setConfirmed(false) }
      else if (i <= 4) setSelected(i - 1)
      else setConfirmed(true)
    }, 1300)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-44 flex flex-col justify-center gap-3">
      <div className="flex items-center justify-between mb-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Запись онлайн</span>
        {confirmed && (
          <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" /> Подтверждено
          </span>
        )}
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <div key={d} className={`rounded-xl py-2 text-xs font-semibold text-center transition-all duration-300 ${selected === i ? 'bg-primary text-white scale-105 shadow-md shadow-primary/30' : 'bg-surface border border-divider text-muted'}`}>
            <div className="font-mono text-[9px] opacity-70 mb-0.5">{d}</div>
            <div>{9 + i * 2}:00</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-black/5' : 'bg-transparent'}`}>
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-white tracking-tight text-sm sm:text-base drop-shadow"
              style={{ textShadow: scrolled ? 'none' : '0 1px 8px rgba(0,0,0,0.4)' }}>Elan Clinic</span>
          </a>
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href}
                className={`text-sm font-medium transition-colors ${scrolled ? 'text-ink/70 hover:text-primary' : 'text-white/80 hover:text-white'}`}>{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="hidden sm:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md shadow-primary/25">
              Записаться <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button onClick={() => setOpen(true)}
              className={`lg:hidden p-2 rounded-full transition-colors ${scrolled ? 'hover:bg-divider' : 'hover:bg-white/10'}`}>
              <Menu className={`h-5 w-5 ${scrolled ? 'text-ink' : 'text-white'}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-[60] transition-all duration-500 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'rgba(26,20,16,0.96)', backdropFilter: 'blur(20px)' }}>
        <div className="flex flex-col h-full p-8">
          <div className="flex items-center justify-between mb-14">
            <span className="font-display font-bold text-white text-lg">Elan Clinic</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full border border-white/20">
              <X className="h-5 w-5 text-white" />
            </button>
          </div>
          <div className="flex flex-col gap-6 flex-1">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="text-3xl font-display font-bold text-white/80 hover:text-primary transition-colors">{l.label}</a>
            ))}
          </div>
          <div className="space-y-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-full font-semibold">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href={`tel:+${PHONE}`} className="flex items-center justify-center gap-2 border border-white/20 text-white py-3.5 rounded-full font-semibold">
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

// Hero
function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 50, opacity: 0, duration: 1.1, delay: 0.2, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.3, delay: 0.45, ease: 'power3.out' })
      gsap.from('.hero-meta', { y: 24, opacity: 0, duration: 0.9, delay: 0.75, ease: 'power3.out' })
      gsap.from('.hero-sub', { y: 20, opacity: 0, duration: 0.9, delay: 0.9, ease: 'power3.out' })
      gsap.from('.hero-cta', { y: 20, opacity: 0, duration: 0.8, delay: 1.05, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-scroll', { opacity: 0, duration: 1, delay: 1.6, ease: 'power2.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  const particles = [
    { top: '18%', right: '8%', delay: '0s', cls: 'w-2 h-2' },
    { top: '26%', right: '14%', delay: '1.2s', cls: 'w-3 h-3' },
    { top: '12%', right: '22%', delay: '0.6s', cls: 'w-1.5 h-1.5' },
    { top: '34%', right: '6%', delay: '2s', cls: 'w-2.5 h-2.5' },
    { top: '8%', right: '30%', delay: '1.5s', cls: 'w-1.5 h-1.5' },
  ]

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1800&q=80&auto=format&fit=crop"
        alt=""
        className="absolute inset-0 h-full w-full object-cover brightness-[0.42]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/85 via-deep/45 to-deep/65" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-deep to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {particles.map((p, i) => (
        <div key={i} className={`absolute rounded-full bg-primary/45 ${p.cls}`}
          style={{ top: p.top, right: p.right, animation: `float 6s ${p.delay} ease-in-out infinite` }} />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-20 min-h-[100dvh] flex flex-col justify-end">
        <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-white/55 mb-6">
          Клиника пластической хирургии · Астана
        </p>
        <h1 className="font-display font-bold text-white tracking-tighter leading-[0.93] max-w-5xl" style={{ fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}>
          <span className="hero-line-1 block">Искусство красоты,</span>
          <span className="hero-line-2 block font-serif italic font-medium" style={{ color: '#CCB08A' }}>точность хирургии</span>
        </h1>
        <p className="hero-sub mt-8 max-w-xl text-white/60 text-base sm:text-lg leading-relaxed">
          Elan Clinic — место, где профессионализм хирурга встречается с индивидуальным подходом. Каждая процедура — шаг к вашей лучшей версии.
        </p>
        <div className="flex flex-wrap gap-3 mt-10">
          <a href="#contact" className="hero-cta magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-primary/30 text-sm sm:text-base">
            Записаться на консультацию <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href={`tel:+${PHONE}`} className="hero-cta magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3.5 rounded-full font-semibold border border-white/15 text-sm sm:text-base">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="hero-cta magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3.5 rounded-full font-semibold border border-white/15 text-sm sm:text-base">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
        <div className="hero-scroll mt-16 flex items-center gap-3">
          <div className="w-px h-12 bg-white/25 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-primary"
              style={{ animation: 'sparkle-fall 2s ease-in-out infinite' }} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">Прокрутите вниз</span>
        </div>
      </div>
    </section>
  )
}

// Features
function Features() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
        y: 44, opacity: 0, duration: 0.85, stagger: 0.16, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-28 sm:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Преимущества</p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight max-w-2xl mb-4">
          Технологии, опыт <span className="font-serif italic font-medium gradient-text">и забота</span>
        </h2>
        <p className="text-muted text-base sm:text-lg max-w-xl mb-16">Три столпа, которые делают Elan Clinic местом, которому доверяют.</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">Процедуры</p>
            <h3 className="font-display text-xl font-bold text-ink mb-5">Широкий спектр услуг</h3>
            <CardShuffler />
            <p className="mt-5 text-sm text-muted leading-relaxed">От диагностики до сложных операций — всё в одном месте. Каждое вмешательство персонализировано.</p>
          </div>
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">Атмосфера</p>
            <h3 className="font-display text-xl font-bold text-ink mb-5">Уютная luxury-среда</h3>
            <SparkleAnim />
            <p className="mt-5 text-sm text-muted leading-relaxed">Клиника создана для комфорта пациента: интерьер, сервис и атмосфера — всё продумано до мелочей.</p>
          </div>
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">Запись</p>
            <h3 className="font-display text-xl font-bold text-ink mb-5">Удобная запись онлайн</h3>
            <BookingScheduler />
            <p className="mt-5 text-sm text-muted leading-relaxed">Выберите удобное время для консультации. Мгновенное подтверждение через WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Pillars
function Pillars() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pillar-item', {
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.18, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const pillars = [
    { end: 500, suffix: '+', label: 'Успешных процедур', desc: 'Сотни пациентов уже доверились нашей команде и получили желаемый результат.' },
    { end: 10, suffix: '+', label: 'Лет опыта', desc: 'Десятилетие работы в области пластической и эстетической хирургии.' },
    { end: 98, suffix: '%', label: 'Удовлетворённость', desc: 'Подавляющее большинство наших пациентов рекомендуют клинику своим близким.' },
  ]

  return (
    <section ref={ref} className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-divider">
          {pillars.map((p, i) => (
            <div key={i} className="pillar-item px-0 lg:px-12 py-10 lg:py-0 first:pl-0 last:pr-0">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-3">{p.label}</p>
              <div className="font-display text-5xl sm:text-6xl font-bold text-ink mb-3 tracking-tight">
                <CountUp end={p.end} suffix={p.suffix} duration={2200} />
              </div>
              <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
              <div className="mt-4 h-px bg-divider overflow-hidden rounded">
                <div className="h-full bg-gradient-to-r from-primary to-primary-light origin-left"
                  style={{ animation: `pillar-sweep 1.4s ease forwards`, animationDelay: `${0.4 + i * 0.2}s`, transform: 'scaleX(0)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Protocol
function Protocol() {
  const containerRef = useRef(null)
  const card1Ref = useRef(null)
  const card2Ref = useRef(null)
  const card3Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      [card1Ref, card2Ref].forEach(r => {
        gsap.to(r.current, {
          scrollTrigger: { trigger: r.current, start: 'top top+=100', end: 'top top+=360', scrub: 1 },
          scale: 0.93, filter: 'blur(4px) saturate(0.6)', opacity: 0.45,
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      cardRef: card1Ref, num: '01', eyebrow: 'Шаг первый', title: 'Первичная консультация',
      desc: 'На личной встрече хирург изучает ваш запрос, проводит осмотр и объясняет все возможные варианты. Никакого давления — только честный разговор.',
      bullets: ['Осмотр и анализ запроса', 'Ответы на все вопросы', 'Прозрачная информация о стоимости'],
      img: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=80&auto=format&fit=crop',
    },
    {
      cardRef: card2Ref, num: '02', eyebrow: 'Шаг второй', title: 'Подготовка к операции',
      desc: 'Мы проводим все необходимые обследования, согласовываем дату и готовим индивидуальный план. УЗИ, анализы — всё в клинике.',
      bullets: ['УЗИ-диагностика', 'Лабораторные обследования', 'Персональный протокол подготовки'],
      img: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80&auto=format&fit=crop',
    },
    {
      cardRef: card3Ref, num: '03', eyebrow: 'Шаг третий', title: 'Операция и восстановление',
      desc: 'Процедура проходит в оснащённой операционной. После — сопровождение на каждом этапе реабилитации до полного восстановления.',
      bullets: ['Операция под постоянным контролем', 'Индивидуальный план реабилитации', 'Поддержка на всём периоде восстановления'],
      img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&auto=format&fit=crop',
    },
  ]

  return (
    <section id="process" ref={containerRef} className="bg-background py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Как мы работаем</p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight">
          Три шага к <span className="font-serif italic font-medium gradient-text">результату</span>
        </h2>
      </div>
      <div className="space-y-6 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {steps.map((s, idx) => (
          <div key={idx} ref={s.cardRef} className="sticky top-24 bg-surface border border-divider rounded-3xl overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-5">
              <div className="lg:col-span-3 p-8 sm:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-4xl font-bold text-primary/20">{s.num}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{s.eyebrow}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-4">{s.title}</h3>
                <p className="text-muted leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-ink/80">
                      <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2 h-56 lg:h-auto">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Services Grid
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
        y: 36, opacity: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="bg-deep text-white py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Наши процедуры</p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight mb-16">
          Всё, что вы <span className="font-serif italic font-medium" style={{ color: '#CCB08A' }}>ищете</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} className="svc-tile bg-deep p-8 sm:p-10 group hover:bg-white/[0.03] transition-colors cursor-default">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{s.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Trust Signals
function TrustSignals() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        ref.current.querySelectorAll('.trust-card').forEach((el, i) => {
          el.style.transition = `opacity 0.7s ease ${i * 0.16}s, transform 0.7s ease ${i * 0.16}s`
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
        })
        obs.disconnect()
      }
    }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const signals = [
    { icon: ShieldCheck, title: 'Сертифицированные хирурги', text: 'Наши врачи — дипломированные специалисты с многолетним опытом в пластической и эстетической хирургии.' },
    { icon: Award, title: 'Современное оборудование', text: 'Клиника оснащена оборудованием последнего поколения для безопасного и точного проведения процедур.' },
    { icon: Star, title: 'Индивидуальный подход', text: 'Каждый пациент получает персональный план лечения с учётом пожеланий, анатомии и ожиданий.' },
  ]

  return (
    <section id="trust" ref={ref} className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4 text-center">Почему Elan Clinic</p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight text-center mb-16">
          Доверие, основанное <span className="font-serif italic gradient-text">на результатах</span>
        </h2>
        <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {signals.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} className="trust-card bg-surface border border-divider rounded-2xl p-8 lift-on-hover"
                style={{ opacity: 0, transform: 'translateY(20px)' }}>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Contact Form
function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const onDrop = useCallback((e) => {
    e.preventDefault(); setDragging(false)
    const added = [...e.dataTransfer.files].filter(f => f.type.startsWith('image/')).slice(0, 5 - files.length)
    setFiles(p => [...p, ...added])
  }, [files.length])

  const onFileInput = (e) => {
    const added = [...e.target.files].filter(f => f.type.startsWith('image/')).slice(0, 5 - files.length)
    setFiles(p => [...p, ...added])
  }

  const onSubmit = (e) => { e.preventDefault(); setStatus('sending'); setTimeout(() => setStatus('sent'), 1300) }

  const fieldCls = "w-full px-4 py-3 rounded-xl border border-divider bg-surface text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"

  return (
    <section id="contact" className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">Связаться</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
              Запишитесь на <span className="font-serif italic gradient-text">консультацию</span>
            </h2>
            <p className="text-muted text-base leading-relaxed mb-10">Оставьте заявку и мы свяжемся с вами в течение 30 минут.</p>
            <div className="space-y-4">
              <a href={`tel:+${PHONE}`} className="flex items-center gap-4 p-4 bg-background rounded-2xl border border-divider lift-on-hover">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-0.5">Телефон</p>
                  <p className="font-semibold text-ink text-sm">{PHONE_DISPLAY}</p>
                </div>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-background rounded-2xl border border-divider lift-on-hover">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-0.5">WhatsApp</p>
                  <p className="font-semibold text-ink text-sm">Написать сообщение</p>
                </div>
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-background rounded-2xl border border-divider lift-on-hover">
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0">
                  <Instagram className="h-5 w-5 text-rose-500" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-0.5">Instagram</p>
                  <p className="font-semibold text-ink text-sm">@elanclinic_astana</p>
                </div>
              </a>
            </div>
            <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/15 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted leading-relaxed">Ваши данные конфиденциальны и не передаются третьим лицам.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-background rounded-3xl border border-divider p-8 sm:p-10 shadow-sm">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">Заявка принята!</h3>
                  <p className="text-muted text-center max-w-xs">Мы свяжемся с вами в течение 30 минут. Или напишите нам прямо сейчас.</p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                    className="mt-4 magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-full font-semibold text-sm">
                    <MessageCircle className="h-4 w-4" /> Написать в WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Имя *</label>
                      <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Ваше имя" className={fieldCls} />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Email</label>
                      <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com" className={fieldCls} />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Телефон / WhatsApp *</label>
                    <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+7 (___) ___-__-__" className={fieldCls} />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Ваш вопрос</label>
                    <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Расскажите, что вас интересует..." className={`${fieldCls} resize-none`} />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">Фото (необязательно, до 5)</label>
                    <div
                      onDragOver={e => { e.preventDefault(); setDragging(true) }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={onDrop}
                      className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors ${dragging ? 'border-primary bg-primary/5' : 'border-divider hover:border-primary/40'}`}>
                      <input type="file" accept="image/*" multiple onChange={onFileInput} className="absolute inset-0 opacity-0 cursor-pointer" />
                      <Upload className="h-6 w-6 text-muted mx-auto mb-2" />
                      <p className="text-xs text-muted">Перетащите или нажмите для загрузки</p>
                    </div>
                    {files.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {files.map((f, i) => (
                          <div key={i} className="flex items-center justify-between text-xs text-muted bg-surface px-3 py-2 rounded-lg border border-divider">
                            <span className="truncate">{f.name}</span>
                            <button type="button" onClick={() => setFiles(p => p.filter((_, j) => j !== i))}>
                              <Trash2 className="h-3.5 w-3.5 ml-2 hover:text-ink" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button type="submit" disabled={status === 'sending'}
                    className="magnetic-btn w-full flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-xl font-semibold text-sm shadow-lg shadow-primary/25 disabled:opacity-70">
                    {status === 'sending'
                      ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Отправляем...</>
                      : <>Отправить заявку <ArrowUpRight className="h-4 w-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-deep text-white py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-display font-bold text-white text-lg">Elan Clinic</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Клиника пластической хирургии в Астане. Точность, эстетика, забота — на каждом этапе.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 ring-pulse" />
              <span className="font-mono text-[10px] text-white/40">Клиника работает</span>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Услуги</p>
            <ul className="space-y-2">
              {SERVICES.map(s => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-white/55 hover:text-primary transition-colors">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Клиника</p>
            <ul className="space-y-2">
              {[['О нас', '#trust'], ['Услуги', '#services'], ['Процесс', '#process'], ['Контакты', '#contact']].map(([l, h]) => (
                <li key={l}><a href={h} className="text-sm text-white/55 hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-4">Контакты</p>
            <ul className="space-y-3">
              <li><a href={`tel:+${PHONE}`} className="flex items-center gap-2 text-sm text-white/55 hover:text-primary transition-colors"><Phone className="h-3.5 w-3.5" /> {PHONE_DISPLAY}</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/55 hover:text-primary transition-colors"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/55 hover:text-primary transition-colors"><Instagram className="h-3.5 w-3.5" /> @elanclinic_astana</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-mono">© {new Date().getFullYear()} Elan Clinic. Все права защищены.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-white/30 text-xs hover:text-white/60 transition-colors">Конфиденциальность</Link>
            <Link to="/terms" className="text-white/30 text-xs hover:text-white/60 transition-colors">Условия</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(id)
  }, [])
  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
