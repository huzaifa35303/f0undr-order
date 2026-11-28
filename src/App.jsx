import React, { useState, useEffect } from 'react'
import {
  MessageSquare,
  Phone,
  Shield,
  Layers,
  Sparkles,
  Cpu,
  Code2,
  Smartphone,
  Gamepad2,
  Video,
  Palette,
  Megaphone,
  Binary,
  Bot,
  ExternalLink,
  Copy,
  Check,
  Globe2,
  Lock,
  FileText,
  HelpCircle,
  Clock,
  ArrowRight,
  X,
  Cookie,
  UserCheck,
  Zap,
  Terminal,
  Database
} from 'lucide-react'

export default function App() {
  const [currency, setCurrency] = useState('USD')
  const [copiedDiscord, setCopiedDiscord] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [cookieConsent, setCookieConsent] = useState(() => {
    return localStorage.getItem('f0undr_cookie_consent') || null
  })
  const [showCookieSettings, setShowCookieSettings] = useState(false)
  const [analyticsCookies, setAnalyticsCookies] = useState(false)

  const rates = {
    USD: { symbol: '$', rate: 1 },
    GBP: { symbol: '£', rate: 0.79 },
    PKR: { symbol: '₨', rate: 278 },
    EUR: { symbol: '€', rate: 0.95 }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const view = params.get('view') || params.get('service')
    if (view) {
      const targetMap = {
        'websites': 'services',
        'mobile-apps': 'services',
        'apps': 'services',
        'ai-swarms': 'services',
        'ai': 'services',
        '3d-games': 'services',
        'games': 'services',
        'scrapers-tools': 'services',
        'tools': 'services',
        'pricing-tiers': 'tiers',
        'tiers': 'tiers',
        'direct-order': 'contact',
        'faq-rights': 'faq',
        'services': 'services',
        'faq': 'faq'
      }
      const targetId = targetMap[view]
      if (targetId) {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }, [])

  const formatPrice = (baseUsd) => {
    const cur = rates[currency] || rates.USD
    const converted = Math.round(baseUsd * cur.rate)
    return `${cur.symbol} ${converted.toLocaleString()}`
  }

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText('king_huzaifa001')
    setCopiedDiscord(true)
    setTimeout(() => setCopiedDiscord(false), 2200)
  }

  const handleCookieAccept = (all = true) => {
    const choice = all ? 'all' : 'essential'
    localStorage.setItem('f0undr_cookie_consent', choice)
    setCookieConsent(choice)
    setShowCookieSettings(false)
  }

  const openWhatsApp = (msg) => {
    const encoded = encodeURIComponent(msg)
    window.open(`https://wa.me/923446789261?text=${encoded}`, '_blank')
  }

  const services = [
    {
      id: 'web',
      title: 'Websites & Web Platforms',
      badge: 'SaaS & Portals',
      icon: Code2,
      basePrice: 590,
      turnaround: '5 - 14 Days',
      desc: 'Next.js 15, React, multi-tenant SaaS architecture, Supabase PostgreSQL, and headless commerce engineered for ultra-fast load times.',
      deliverables: ['Production Next.js Source Code', 'Full Responsive Design', 'Authentication & DB Schema', '100% SEO & Performance Pass'],
      tech: ['Next.js', 'React', 'Tailwind', 'Supabase', 'PostgreSQL'],
      waMessage: 'Hi Huzaifa, I would like to commission a custom Website / Web Platform.'
    },
    {
      id: 'mobile',
      title: 'Mobile Applications',
      badge: 'iOS & Android',
      icon: Smartphone,
      basePrice: 890,
      turnaround: '10 - 21 Days',
      desc: 'Cross-platform native mobile applications crafted with Flutter or React Native, biometrics, offline-first sync, and push notifications.',
      deliverables: ['Cross-Platform Mobile App', 'iOS & Android Production Builds', 'Native Device API Integrations', 'App Store / Play Store Prep'],
      tech: ['Flutter', 'React Native', 'Dart', 'Fastlane', 'SQLite'],
      waMessage: 'Hi Huzaifa, I would like to commission a Mobile Application (iOS/Android).'
    },
    {
      id: 'ai',
      title: 'Autonomous AI Systems & LLMs',
      badge: 'Multi-Agent Swarms',
      icon: Bot,
      basePrice: 790,
      turnaround: '7 - 18 Days',
      desc: 'Autonomous agent swarms, private RAG pipelines, fine-tuned reasoning models, and real-time voice and vision agent integrations.',
      deliverables: ['Autonomous Swarm Architecture', 'Vector Search & Embeddings', 'Model Fine-tuning / Guardrails', 'Zero Hallucination Protocol'],
      tech: ['agency-agents', 'LangChain', 'pgvector', 'Gemini', 'Claude'],
      waMessage: 'Hi Huzaifa, I would like to commission an Autonomous AI System / RAG Pipeline.'
    },
    {
      id: 'games',
      title: 'Games & Interactive 3D',
      badge: 'WebGL & Engines',
      icon: Gamepad2,
      basePrice: 690,
      turnaround: '8 - 20 Days',
      desc: 'Interactive 3D web experiences, Three.js WebGL browser titles, Godot Engine games, and multiplayer WebSocket game servers.',
      deliverables: ['WebGL / Godot Game Build', 'Custom 3D Low-Poly Assets', 'Multiplayer WebSocket Server', 'Virtual Controls & Shaders'],
      tech: ['Three.js', 'Godot 4', 'GLSL', 'WebSockets', 'Blender'],
      waMessage: 'Hi Huzaifa, I would like to commission a Game / 3D Interactive Web Experience.'
    },
    {
      id: 'scrapers',
      title: 'Custom Tools, Scrapers & Reverse Eng',
      badge: 'Automation & REA',
      icon: Binary,
      basePrice: 420,
      turnaround: '3 - 8 Days',
      desc: 'Anti-bot bypass web scrapers, private API reverse engineering, custom Discord/Telegram bots, Chrome extensions, and cloud cron jobs.',
      deliverables: ['Playwright/Python Scraper Script', 'Private API Wrapper', 'Discord/Telegram Bot Package', 'Cloud Deployment Workflow'],
      tech: ['Playwright', 'Python', 'rea', 'Docker', 'FastAPI'],
      waMessage: 'Hi Huzaifa, I would like to commission a Custom Scraper / Bot / Reverse Engineering tool.'
    },
    {
      id: 'videos',
      title: 'Videos & 3D CGI Commercials',
      badge: '4K Cinematic',
      icon: Video,
      basePrice: 480,
      turnaround: '4 - 10 Days',
      desc: 'Blender 3D photorealistic product commercials, 4K SaaS explainer trailers, motion graphics, and sound design.',
      deliverables: ['4K UHD Master Render', 'Blender 3D Project Files', 'Short-Form Reels/Shorts Cuts', 'Commercial Audio & SFX License'],
      tech: ['Blender 3D', 'After Effects', 'Cycles/Eevee', 'DaVinci'],
      waMessage: 'Hi Huzaifa, I would like to commission a 3D CGI Video / Product Trailer.'
    },
    {
      id: 'branding',
      title: 'Design Systems & 3D Mockups',
      badge: 'Brand & 3D Assets',
      icon: Palette,
      basePrice: 380,
      turnaround: '3 - 7 Days',
      desc: 'Figma component systems, dark luxury UI design, bespoke vector logos, and photorealistic 3D hardware and packaging mockups.',
      deliverables: ['Complete Figma Design System', 'Photorealistic 3D Packaging', 'Bespoke SVG Vector Assets', 'Commercial Rights Transfer'],
      tech: ['Figma', 'Blender', 'hallmark', 'Vector Art'],
      waMessage: 'Hi Huzaifa, I would like to commission Design Systems & 3D Mockups.'
    },
    {
      id: 'voice',
      title: 'Conversational Voice AI & Telephony',
      badge: 'Real-Time Voice',
      icon: Zap,
      basePrice: 650,
      turnaround: '5 - 12 Days',
      desc: 'Sub-500ms real-time conversational voice agents, custom voice synthesis, telephony dispatch bots, and speech intelligence.',
      deliverables: ['Real-Time Voice Bot Pipeline', 'SIP / WebRTC Telephony Flow', 'Custom Voice Profile Setup', 'Live Audio Transcription Engine'],
      tech: ['voicestudio', 'WebRTC', 'Whisper', 'TTS', 'Node.js'],
      waMessage: 'Hi Huzaifa, I would like to commission a Conversational Voice AI Bot.'
    }
  ]

  const tiers = [
    {
      name: 'Starter Sprint',
      desc: 'Ideal for targeted tools, landing pages, scrapers, or focused prototypes.',
      basePrice: 450,
      timeline: '3 - 7 Days',
      features: [
        'Dedicated Architecture by M. Huzaifa',
        'Direct WhatsApp & Discord Coordination',
        'Production Deployment on Vercel / Cloud',
        'Full Source Code & 100% IP Transfer',
        '14 Days Post-Delivery Support'
      ],
      waMessage: 'Hi Huzaifa, I want to commission the Starter Sprint tier.'
    },
    {
      name: 'Studio Pro',
      highlight: true,
      desc: 'Complete production platforms, full-stack SaaS, cross-platform apps, or AI systems.',
      basePrice: 950,
      timeline: '10 - 21 Days',
      features: [
        'End-to-End System Engineering',
        'Custom Database, Auth & Backend API',
        'Hallmark Bespoke UI & Open-SEO Suite',
        'Direct Voice Calls & Weekly Milestone Demos',
        'Stripe & PayPal Escrow Support',
        '30 Days Post-Delivery Priority Support'
      ],
      waMessage: 'Hi Huzaifa, I want to commission the Studio Pro tier.'
    },
    {
      name: 'Bespoke Swarm',
      desc: 'Enterprise multi-agent networks, complex 3D WebGL titles, or reverse-engineered infrastructure.',
      basePrice: 1850,
      timeline: '14 - 35 Days',
      features: [
        'Autonomous Multi-Agent Architecture',
        'Reverse Engineering & Custom Protocols',
        'Scalable High-Throughput Infrastructure',
        'Direct Founder Line 24/7 Access',
        'Comprehensive Security & Anti-Bot Hardening',
        '60 Days Dedicated Maintenance'
      ],
      waMessage: 'Hi Huzaifa, I want to commission the Bespoke Swarm tier.'
    }
  ]

  const techStackBadges = [
    { name: 'agency-agents', desc: 'Autonomous Swarms' },
    { name: 'appflowy', desc: 'Desktop/Mobile Systems' },
    { name: 'codebase-memory-mcp', desc: 'Semantic Graph' },
    { name: 'graphify', desc: 'Knowledge Clustered Graphs' },
    { name: 'hallmark', desc: 'Crafted Design Contract' },
    { name: 'open-seo', desc: 'Search Sitelinks & Schema' },
    { name: 'public-apis', desc: 'Enterprise Integrations' },
    { name: 'rea', desc: 'Reverse Engineer Anything' },
    { name: 'voicestudio', desc: 'Conversational Voice AI' }
  ]

  return (
    <div className="min-h-screen bg-[#090807] text-stone-200 font-sans selection:bg-orange-600 selection:text-white pb-24">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#090807]/90 border-b border-stone-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 p-0.5 shadow-lg shadow-orange-600/20">
              <div className="w-full h-full bg-[#0c0a09] rounded-[10px] flex items-center justify-center">
                <span className="font-mono font-bold text-base text-amber-300">f0</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-stone-100 tracking-tight">f0undr</span>
                <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full bg-orange-950/80 border border-orange-500/30 text-orange-400">Atelier</span>
              </div>
              <p className="text-[11px] text-stone-400 font-mono">Directed by M.Huzaifa</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-300">
            <a href="#services" className="hover:text-orange-400 transition-colors">Services</a>
            <a href="#tiers" className="hover:text-orange-400 transition-colors">Pricing Tiers</a>
            <a href="#technologies" className="hover:text-orange-400 transition-colors">Tech Foundations</a>
            <a href="#process" className="hover:text-orange-400 transition-colors">Process</a>
            <a href="#faq" className="hover:text-orange-400 transition-colors">FAQ & Rights</a>
            <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5 text-xs font-mono">
              {Object.keys(rates).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 rounded-md transition-all ${
                    currency === c
                      ? 'bg-orange-600 text-white font-semibold'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  aria-label={`Switch currency to ${c}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => openWhatsApp('Hi Huzaifa, I would like to commission an engineering or creative project.')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-semibold text-xs shadow-lg shadow-orange-600/20 transition-all transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden pt-16 pb-20 border-b border-stone-800/60">
        <div className="absolute inset-0 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.07] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/90 border border-stone-800 mb-6 text-xs text-stone-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-stone-300">Direct Commission Atelier</span>
            <span className="text-stone-600">•</span>
            <span className="text-orange-400 font-mono">No Middlemen, Talk to the Lead</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-100 tracking-tight leading-tight max-w-4xl mx-auto">
            Commission Bespoke Software, Mobile Apps & <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent">Autonomous AI</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-stone-400 max-w-2xl mx-auto leading-relaxed">
            Engineered personally by M.Huzaifa. No robotic forms or ticketing queues. Connect directly on WhatsApp, Discord, or Phone to inspect deliverables, set milestones, and launch.
          </p>

          <div id="contact" className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openWhatsApp('Hi Huzaifa, I am ready to commission a project. Let’s discuss requirements.')}
              className="px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm shadow-xl shadow-orange-600/30 flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4 text-amber-200" />
              <span>Commission via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleCopyDiscord}
              className="px-6 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-sm flex items-center gap-2.5 transition-all"
            >
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span>{copiedDiscord ? 'Username Copied!' : 'Discord: king_huzaifa001'}</span>
              {copiedDiscord ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-stone-400" />}
            </button>

            <a
              href="tel:+923446789261"
              className="px-6 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-sm flex items-center gap-2.5 transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Direct Call: 0344 6789261</span>
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800">
              <div className="text-orange-400 font-mono font-bold text-xl">100% IP</div>
              <p className="text-xs text-stone-400 mt-1">Full code & design ownership handed to you on delivery.</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800">
              <div className="text-amber-400 font-mono font-bold text-xl">50 / 50</div>
              <p className="text-xs text-stone-400 mt-1">Commencement deposit with balance upon final approval.</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800">
              <div className="text-emerald-400 font-mono font-bold text-xl">Escrow Safe</div>
              <p className="text-xs text-stone-400 mt-1">Stripe, PayPal Buyer Protection, and Raast / Wire.</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800">
              <div className="text-sky-400 font-mono font-bold text-xl">Zero Dark</div>
              <p className="text-xs text-stone-400 mt-1">No hidden fees, no synthetic metrics, authentic deliverables.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-mono text-orange-400 tracking-wider uppercase">Disciplines</span>
            <h2 className="text-3xl font-extrabold text-stone-100 tracking-tight mt-1">
              Bespoke Production Domains
            </h2>
          </div>
          <p className="text-xs text-stone-400 font-mono mt-2 md:mt-0">
            Click any discipline to initiate a pre-filled direct commission order
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon
            return (
              <div
                key={svc.id}
                className="group relative p-6 rounded-2xl bg-stone-950 border border-stone-800 hover:border-orange-500/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-stone-900 border border-stone-800 group-hover:border-orange-500/40 flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-400">
                      {svc.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-100 group-hover:text-orange-300 transition-colors">
                    {svc.title}
                  </h3>

                  <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                    {svc.desc}
                  </p>

                  <div className="my-4 pt-4 border-t border-stone-800/80">
                    <div className="text-[11px] font-mono text-stone-400 mb-2 font-semibold">Deliverables:</div>
                    <ul className="space-y-1.5 text-xs text-stone-300">
                      {svc.deliverables.map((d, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {svc.tech.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-900 text-stone-400 border border-stone-800">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-800">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-xs text-stone-500 font-mono">From</span>
                    <span className="text-base font-mono font-bold text-stone-100">
                      {formatPrice(svc.basePrice)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openWhatsApp(svc.waMessage)}
                      className="w-full py-2 px-3 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyDiscord}
                      className="w-full py-2 px-3 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Discord</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section id="technologies" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-stone-800/80">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono text-orange-400 tracking-wider uppercase">Engineering Foundations</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100 tracking-tight mt-1">
            Production Toolkits & Architectures
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 mt-2">
            Leveraging battle-tested open engineering suites for zero-compromise execution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techStackBadges.map((item) => (
            <div key={item.name} className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
              <div>
                <div className="font-mono text-xs font-bold text-amber-300">{item.name}</div>
                <div className="text-[11px] text-stone-400 mt-0.5">{item.desc}</div>
              </div>
              <span className="w-2 h-2 rounded-full bg-orange-500" />
            </div>
          ))}
        </div>
      </section>

      <section id="tiers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-stone-800/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono text-orange-400 tracking-wider uppercase">Engagement</span>
          <h2 className="text-3xl font-extrabold text-stone-100 tracking-tight mt-1">
            Studio Commission Tiers
          </h2>
          <p className="text-sm text-stone-400 mt-2">
            Direct pricing transparency. Zero hidden platform fees. 100% intellectual property ownership transferred upon completion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 flex flex-col justify-between transition-all ${
                tier.highlight
                  ? 'bg-gradient-to-b from-stone-900 to-stone-950 border-2 border-orange-500 shadow-xl shadow-orange-600/10'
                  : 'bg-stone-950 border border-stone-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-stone-100">{tier.name}</h3>
                  {tier.highlight && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-orange-500 text-white font-bold">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-400 mb-6">{tier.desc}</p>

                <div className="mb-6 pb-6 border-b border-stone-800">
                  <div className="text-xs text-stone-500 font-mono">Starting At</div>
                  <div className="text-3xl font-mono font-bold text-stone-100 mt-1">
                    {formatPrice(tier.basePrice)}
                  </div>
                  <div className="text-xs text-orange-400 font-mono mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Timeline: {tier.timeline}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="text-xs font-semibold text-stone-300 font-mono">Scope Includes:</div>
                  {tier.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => openWhatsApp(tier.waMessage)}
                  className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    tier.highlight
                      ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30'
                      : 'bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Commission This Tier</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="process" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-stone-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-orange-400 tracking-wider uppercase">Direct Workflow</span>
          <h2 className="text-3xl font-extrabold text-stone-100 tracking-tight mt-1">
            How An Order Works
          </h2>
          <p className="text-sm text-stone-400 mt-2">
            No endless tickets. You deal directly with M.Huzaifa from first message to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-orange-950 border border-orange-500/30 text-orange-400 font-mono font-bold flex items-center justify-center mb-4">
              01
            </div>
            <h3 className="text-sm font-bold text-stone-100 mb-2">1. Direct Contact</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Message via WhatsApp, Discord (king_huzaifa001), or call with your project goals, references, and deadline.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-orange-950 border border-orange-500/30 text-orange-400 font-mono font-bold flex items-center justify-center mb-4">
              02
            </div>
            <h3 className="text-sm font-bold text-stone-100 mb-2">2. Architecture & Quote</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              We define clear milestone deliverables, tech stack, fixed pricing, and timeline with zero hidden fees.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-orange-950 border border-orange-500/30 text-orange-400 font-mono font-bold flex items-center justify-center mb-4">
              03
            </div>
            <h3 className="text-sm font-bold text-stone-100 mb-2">3. 50% Escrow Deposit</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Commence via secure Stripe invoice, PayPal Buyer Protection, or direct bank transfer (Raast / IBAN).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-orange-950 border border-orange-500/30 text-orange-400 font-mono font-bold flex items-center justify-center mb-4">
              04
            </div>
            <h3 className="text-sm font-bold text-stone-100 mb-2">4. Review & Full IP Transfer</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              We demonstrate live milestone builds. Balance is settled upon your approval and 100% repository transfer.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-stone-800/80">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-orange-400 tracking-wider uppercase">Transparency</span>
          <h2 className="text-3xl font-extrabold text-stone-100 tracking-tight mt-1">
            Frequently Asked Questions & Rights
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-xl bg-stone-950 border border-stone-800">
            <h3 className="text-sm font-bold text-stone-100 mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-400" />
              <span>Who owns the source code and designs after delivery?</span>
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              You own 100% of the repository, source code, design assets, Figma tokens, Docker files, and intellectual property. We do not retain proprietary lock-in.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-stone-950 border border-stone-800">
            <h3 className="text-sm font-bold text-stone-100 mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-400" />
              <span>Why place orders directly through WhatsApp, Discord, or Phone instead of a web form?</span>
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Automated forms add friction and miscommunication. Direct contact allows M.Huzaifa to immediately clarify edge cases, inspect reference repositories, provide accurate milestone quotes, and give you immediate direct engineering access.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-stone-950 border border-stone-800">
            <h3 className="text-sm font-bold text-stone-100 mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-400" />
              <span>What are the refund and milestone protection policies?</span>
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              If work has not commenced, 100% of the deposit is refundable. During development, payments are milestone-governed; you approve each deliverable before the final milestone is billed.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-stone-950 border border-stone-800">
            <h3 className="text-sm font-bold text-stone-100 mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-400" />
              <span>What is your policy regarding data privacy and children under 18?</span>
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              We collect zero unnecessary tracking data. Our services are directed toward business entities and individuals aged 18 and older. We do not knowingly collect personal data from minors.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-800/80 bg-stone-950/60 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-base text-stone-100">f0undr Atelier</span>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                Bespoke Engineering & Creative Production Studio. Directed personally by M.Huzaifa.
              </p>
              <div className="mt-4 text-xs font-mono text-stone-500">
                Location: Pakistan (Global Remote)
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-stone-200 uppercase tracking-wider font-mono mb-3">Direct Channels</div>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <a
                    href="https://wa.me/923446789261"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-400 flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp: +92 344 6789261</span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleCopyDiscord}
                    className="hover:text-orange-400 flex items-center gap-1.5 text-left"
                  >
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Discord: king_huzaifa001</span>
                  </button>
                </li>
                <li>
                  <a href="tel:+923446789261" className="hover:text-orange-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-sky-400" />
                    <span>Phone: 0344 6789261</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold text-stone-200 uppercase tracking-wider font-mono mb-3">Legal & Compliance</div>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <button type="button" onClick={() => setActiveModal('privacy')} className="hover:text-stone-200">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('terms')} className="hover:text-stone-200">
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('refund')} className="hover:text-stone-200">
                    Refund Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('cookie')} className="hover:text-stone-200">
                    Cookie Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold text-stone-200 uppercase tracking-wider font-mono mb-3">User Rights & Trust</div>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <button type="button" onClick={() => setActiveModal('deletion')} className="hover:text-stone-200">
                    Data Deletion Request
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('age')} className="hover:text-stone-200">
                    Age Consent & Minors Notice
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('unsubscribe')} className="hover:text-stone-200">
                    Unsubscribe / Opt-Out
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setShowCookieSettings(true)} className="hover:text-stone-200">
                    Manage Cookie Preferences
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 font-mono">
            <div>
              © 2026 f0undr Atelier. Directed by M.Huzaifa. All rights reserved.
            </div>
            <div className="mt-2 sm:mt-0">
              Zero Hidden Fees • 100% Source Code Transfer • Escrow Protected
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-stone-900/95 backdrop-blur-md border border-stone-700/80 rounded-2xl shadow-2xl p-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => openWhatsApp('Hi Huzaifa, I am inquiring about commissioning an order.')}
          className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-md"
        >
          <MessageSquare className="w-3.5 h-3.5 text-amber-200" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleCopyDiscord}
          className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Terminal className="w-3.5 h-3.5 text-indigo-400" />
          <span>{copiedDiscord ? 'Copied!' : 'Discord'}</span>
        </button>

        <a
          href="tel:+923446789261"
          className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span>Call</span>
        </a>
      </div>

      {!cookieConsent && (
        <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 p-5 rounded-2xl bg-stone-950 border border-stone-700 shadow-2xl text-stone-200 animate-fade-in">
          <div className="flex items-start gap-3">
            <Cookie className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <div className="font-bold text-stone-100 text-sm mb-1">Privacy & Cookie Consent</div>
              <p className="text-stone-400 leading-relaxed">
                We use strictly necessary local storage to remember your currency and theme preferences. No invasive tracking cookies or third-party advertising scripts are run.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCookieAccept(true)}
                  className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs transition-colors"
                >
                  Accept Necessary
                </button>
                <button
                  type="button"
                  onClick={() => handleCookieAccept(false)}
                  className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs transition-colors"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={() => setShowCookieSettings(true)}
                  className="px-2 py-1.5 text-stone-400 hover:text-stone-200 text-xs underline"
                >
                  Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCookieSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-stone-950 border border-stone-800 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <div className="font-bold text-stone-100 text-base">Cookie Preferences</div>
              <button
                type="button"
                onClick={() => setShowCookieSettings(false)}
                className="text-stone-400 hover:text-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-4 space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-stone-200">Strictly Necessary</div>
                  <div className="text-stone-400 text-[11px]">Enables currency selection and security features.</div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">Always Active</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-stone-200">Performance & Analytics</div>
                  <div className="text-stone-400 text-[11px]">Anonymous metrics to evaluate site uptime.</div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsCookies}
                  onChange={(e) => setAnalyticsCookies(e.target.checked)}
                  className="w-4 h-4 accent-orange-600 rounded"
                />
              </div>
            </div>
            <div className="pt-4 border-t border-stone-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleCookieAccept(false)}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
              >
                Save Choices
              </button>
              <button
                type="button"
                onClick={() => handleCookieAccept(true)}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-stone-950 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800 mb-6">
              <h2 className="text-lg font-bold text-stone-100 uppercase tracking-wide font-mono">
                {activeModal === 'privacy' && 'Privacy Policy'}
                {activeModal === 'terms' && 'Terms of Service'}
                {activeModal === 'refund' && 'Refund & Milestone Policy'}
                {activeModal === 'cookie' && 'Cookie Policy'}
                {activeModal === 'deletion' && 'Data Deletion Request'}
                {activeModal === 'age' && 'Age Verification & Minor Protection'}
                {activeModal === 'unsubscribe' && 'Opt-Out & Unsubscribe'}
              </h2>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-stone-300 leading-relaxed">
              {activeModal === 'privacy' && (
                <>
                  <p><strong>1. Data Controller:</strong> f0undr Atelier, directed by M.Huzaifa. Contact: WhatsApp +92 344 6789261 or Discord king_huzaifa001.</p>
                  <p><strong>2. Information We Collect:</strong> Only project briefs, specifications, and contact handles shared voluntarily by you during project discussions.</p>
                  <p><strong>3. Zero Third-Party Sale:</strong> We never sell, rent, or trade your personal or business data to any third party.</p>
                  <p><strong>4. Data Retention:</strong> Communication logs are retained solely for the duration of the project sprint and warranty period.</p>
                </>
              )}

              {activeModal === 'terms' && (
                <>
                  <p><strong>1. Commission Contract:</strong> Each project initiates upon agreement of the milestone brief, price, and timeline.</p>
                  <p><strong>2. Milestone Structure:</strong> 50% deposit commences development; 50% balance is payable upon delivery inspection.</p>
                  <p><strong>3. 100% IP Transfer:</strong> Full repository source code, architecture, designs, and credentials transfer immediately to the client upon full payment.</p>
                  <p><strong>4. Confidentiality:</strong> All client proprietary workflows, algorithms, and business logic remain strictly confidential under NDA principles.</p>
                </>
              )}

              {activeModal === 'refund' && (
                <>
                  <p><strong>1. Pre-Commencement:</strong> If a project is cancelled prior to development commencement, a 100% refund of the deposit is granted.</p>
                  <p><strong>2. Milestone Milieu:</strong> Work conducted up to an approved milestone is non-refundable, as engineering hours have been dedicated.</p>
                  <p><strong>3. Disputed Deliverables:</strong> If deliverables do not match agreed specifications, revisions are provided at zero additional charge until aligned.</p>
                </>
              )}

              {activeModal === 'cookie' && (
                <>
                  <p><strong>1. Functional Cookies Only:</strong> We use local storage purely to remember your chosen currency (USD/GBP/PKR/EUR) and compliance choices.</p>
                  <p><strong>2. No Ad Retargeting:</strong> We run zero tracking pixels (Meta Pixel, Google AdSense) on this platform.</p>
                </>
              )}

              {activeModal === 'deletion' && (
                <>
                  <p>To request permanent deletion of your project briefs, contact details, or archived chat history:</p>
                  <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 my-3">
                    <p className="text-stone-200 font-semibold mb-2">Instant Deletion Channels:</p>
                    <ul className="space-y-1 font-mono text-[11px]">
                      <li>• WhatsApp: Send "DELETE MY DATA" to +92 344 6789261</li>
                      <li>• Discord: Direct message king_huzaifa001 with your handle</li>
                    </ul>
                  </div>
                  <p>All records will be purged within 24 hours of receiving the request.</p>
                </>
              )}

              {activeModal === 'age' && (
                <>
                  <p><strong>Age Requirement:</strong> This platform and services are intended exclusively for individuals aged 18 years or older, or authorized corporate entities.</p>
                  <p>We do not intentionally solicit, collect, or store information from children under 13 (COPPA) or minors under 18.</p>
                </>
              )}

              {activeModal === 'unsubscribe' && (
                <>
                  <p>Because we do not run automated marketing newsletters or email blasts, you will never receive unsolicited spam from f0undr Atelier.</p>
                  <p>If you wish to cease ongoing project updates or follow-ups, message "STOP" via WhatsApp or Discord at any time.</p>
                </>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-stone-800 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
