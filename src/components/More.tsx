import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Cloud, Download, Globe, GraduationCap, Github, HardDrive, MapPin, Smartphone } from 'lucide-react'
import {
  ADVISER,
  AI_ENDPOINTS,
  APP,
  CLOUD_MODELS,
  FAQ,
  LINKS,
  LOCAL_MODELS,
  PHASES,
  PIPELINE,
  PROVIDERS,
  SCHOOL,
  STACK,
  TEAM,
} from '@/data/sultiai'
import { SectionHead } from './Sections'

export function Technology() {
  return (
    <section id="technology" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHead
        eyebrow="AI technology"
        title={
          <>
            Speech → Context → <span className="font-display italic text-gradient">Recommendation.</span>
          </>
        }
      >
        Under the hood, SultiAI combines speech recognition, intent classification and acoustic analysis to understand what
        you said — and how you said it.
      </SectionHead>

      {/* Conversation pipeline */}
      <div className="reveal mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <div className="text-xs font-bold uppercase tracking-widest text-white/40">AI conversation pipeline</div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {PIPELINE.map((p, k) => (
            <li key={p.name} className="relative rounded-2xl bg-ink p-4 ring-1 ring-white/10">
              <span className="font-mono text-[10px] text-mint">STEP {k + 1}</span>
              <div className="mt-2 font-bold leading-tight">{p.name}</div>
              <div className="mt-1 text-xs text-white/50">{p.body}</div>
              {k < PIPELINE.length - 1 && (
                <ArrowRight size={14} className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-mint lg:block" />
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Provider chain */}
        <div className="reveal rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/[0.08] to-transparent p-6 sm:p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-mint-soft">AI provider chain</div>
          <p className="mt-3 text-white/65">
            A Node.js/Express backend routes every coach through a fallback chain — Groq, OpenRouter, and Gemini —
            with Whisper large-v3 for speech-to-text and neural TTS for voice.
          </p>
          <ul className="mt-6 space-y-3">
            {PROVIDERS.map((f) => (
              <li key={f.name} className="flex gap-3">
                <span className="mt-0.5 w-20 shrink-0 rounded-md bg-mint/15 px-2 py-0.5 text-center font-mono text-xs font-bold text-mint-glow">
                  {f.name}
                </span>
                <span className="text-sm text-white/65">{f.body}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 overflow-hidden rounded-2xl bg-black/40 font-mono text-xs ring-1 ring-white/10">
            {AI_ENDPOINTS.map((e) => (
              <div key={e.path} className="flex gap-3 border-b border-white/5 px-4 py-2.5 last:border-0">
                <span className={e.method === 'GET' ? 'text-sun' : 'text-mint'}>{e.method}</span>
                <span className="text-white">{e.path}</span>
                <span className="ml-auto hidden text-right text-white/40 sm:block">{e.body}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stack + hybrid */}
        <div className="space-y-5">
          <div className="reveal rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div className="text-xs font-bold uppercase tracking-widest text-white/40">Technology stack</div>
            <dl className="mt-5 space-y-3">
              {STACK.map((s) => (
                <div key={s.layer} className="grid grid-cols-[6.5rem_1fr] items-start gap-3">
                  <dt className="pt-1 text-sm text-white/45">{s.layer}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <span key={i} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs font-medium">
                        {i}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <HardDrive size={18} className="text-mint" />
              <div className="mt-3 font-bold">On-server NLP</div>
              <ul className="mt-3 space-y-2 text-sm">
                {LOCAL_MODELS.map((m) => (
                  <li key={m.model}>
                    <span className="font-semibold">{m.model}</span>{' '}
                    <span className="text-white/40">· {m.size}</span>
                    <div className="text-xs text-white/50">{m.purpose}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <Cloud size={18} className="text-sun" />
              <div className="mt-3 font-bold">Cloud AI providers</div>
              <ul className="mt-3 space-y-2 text-sm">
                {CLOUD_MODELS.map((m) => (
                  <li key={m.model}>
                    <span className="font-semibold">{m.model}</span>{' '}
                    <span className="text-white/40">· {m.size}</span>
                    <div className="text-xs text-white/50">{m.purpose}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function DownloadSection() {
  const steps = [
    'Open sultiai-app.onrender.com in any browser — no install needed — or grab the Android APK.',
    'Sign in and pick your native language and learning goal.',
    'Start with a coach chat, a voice session, or a daily challenge.',
    'Earn XP, keep your streak, and say your first confident “kumusta”.',
  ]
  return (
    <section id="download" className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(32,214,199,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal grain relative overflow-hidden rounded-[2.5rem] border border-mint/25 bg-gradient-to-br from-[#0b2a3a] via-ink to-[#0d1b33] p-8 sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow">
                <Smartphone size={14} /> Get started
              </span>
              <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                Your first <span className="font-display italic text-gradient">“kumusta”</span> is one tap away.
              </h2>
              <p className="mt-5 max-w-lg text-lg text-white/60">
                SultiAI runs free in your browser — no install, no app store. Prefer an app icon? The Android APK is on Google Drive.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={LINKS.web} target="_blank" rel="noreferrer" className="btn btn-primary text-base">
                  <Globe size={19} /> Open Web App — No Install
                </a>
                <a href={LINKS.apk} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Download size={17} /> Download APK
                </a>
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Github size={17} /> Source code
                </a>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-white/40">Version</dt>
                  <dd className="font-semibold">{APP.version}</dd>
                </div>
                <div>
                  <dt className="text-white/40">Package</dt>
                  <dd className="font-mono font-semibold">{APP.androidPackage}</dd>
                </div>
                <div>
                  <dt className="text-white/40">Platform</dt>
                  <dd className="font-semibold">Web + Android APK</dd>
                </div>
                <div>
                  <dt className="text-white/40">Built with</dt>
                  <dd className="font-semibold">{APP.framework}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-5">
              <div className="rounded-3xl bg-black/30 p-6 ring-1 ring-white/10">
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">How to get started</div>
                <ol className="mt-4 space-y-4">
                  {steps.map((s, k) => (
                    <li key={k} className="flex gap-3 text-sm">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-ink">
                        {k + 1}
                      </span>
                      <span className="text-white/75">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-3xl bg-black/30 p-6 ring-1 ring-white/10">
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">Permissions it asks for</div>
                <ul className="mt-4 space-y-2.5">
                  {APP.permissions.map((p) => (
                    <li key={p.name} className="flex gap-2.5 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0 text-mint" />
                      <span>
                        <span className="font-semibold">{p.name}</span> <span className="text-white/50">— {p.why}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Team() {
  return (
    <section id="team" className="border-y border-white/5 bg-deep py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Built by Team 5"
              title={
                <>
                  A capstone project, <span className="font-display italic text-gradient">made in Davao.</span>
                </>
              }
            >
              SultiAI is a Bachelor of Science in Information Technology capstone project developed by students of {SCHOOL}
            </SectionHead>
            <div className="reveal mt-8 flex flex-wrap gap-2 text-sm text-white/60">
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5">
                <GraduationCap size={14} className="text-mint" /> {SCHOOL}
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5">
                <MapPin size={14} className="text-mint" /> Davao City
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {TEAM.map((m) => (
              <div key={m.name} className="reveal flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-mint-soft to-brand font-bold text-ink">
                  {initials(m.name)}
                </span>
                <div>
                  <div className="font-bold">{m.name}</div>
                  <div className="text-sm text-white/50">{m.role}</div>
                </div>
              </div>
            ))}
            <div className="reveal flex items-center gap-4 rounded-3xl border border-sun/25 bg-sun/[0.05] p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sun font-bold text-ink">RB</span>
              <div>
                <div className="font-bold">{ADVISER.name}</div>
                <div className="text-sm text-white/50">{ADVISER.role}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal mt-16">
          <div className="text-xs font-bold uppercase tracking-widest text-white/40">Development roadmap</div>
          <ol className="mt-5 grid gap-3 md:grid-cols-4">
            {PHASES.map((p) => (
              <li
                key={p.name}
                className={`rounded-2xl p-5 ring-1 ${p.current ? 'bg-mint/10 ring-mint/40' : 'bg-white/[0.02] ring-white/10'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{p.name}</span>
                  {p.current && (
                    <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold uppercase text-ink">Current</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-white/55">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function initials(name: string) {
  const words = name.split(' ').filter((w) => /^[A-Z][a-z]/.test(w))
  return `${words[0][0]}${words.at(-1)![0]}`
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-24 lg:py-32">
      <SectionHead
        eyebrow="FAQ"
        center
        title={
          <>
            Good questions. <span className="font-display italic text-gradient">Straight answers.</span>
          </>
        }
      />
      <div className="mt-12 space-y-3">
        {FAQ.map((f, k) => {
          const isOpen = open === k
          return (
            <div key={f.q} className="reveal overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3>
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : k)}
                >
                  {f.q}
                  <ChevronDown size={18} className={`shrink-0 text-mint transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <p className="overflow-hidden px-6 text-white/60">
                  <span className="block pb-5">{f.a}</span>
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-deep">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2.5 font-bold">
              <img src="/.netlify/images?url=/images/sulti-icon.png&w=72&fm=webp" width={36} height={36} alt="" className="rounded-xl" />
              <span className="text-lg">
                Sulti<span className="text-mint">AI</span>
              </span>
            </a>
            <p className="mt-4 font-display text-xl italic leading-snug text-white/70">
              Speak naturally. Learn continuously. Understand the culture. Communicate confidently.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm text-white/55" aria-label="Footer">
            <a href="#features" className="hover:text-white">Features</a>
            <a href={LINKS.web} target="_blank" rel="noreferrer" className="hover:text-white">Open Web App</a>
            <a href="#modules" className="hover:text-white">Modules</a>
            <a href={LINKS.apk} target="_blank" rel="noreferrer" className="hover:text-white">Download APK</a>
            <a href="#technology" className="hover:text-white">AI Technology</a>
            <a href={LINKS.authors} target="_blank" rel="noreferrer" className="hover:text-white">Authors</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href={LINKS.license} target="_blank" rel="noreferrer" className="hover:text-white">MIT License</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40">
          <span>© 2026 Team 5 — SultiAI. Released under the MIT License.</span>
          <span>SultiAI — AI Language Companion for Context-Aware Communication</span>
        </div>
      </div>
    </footer>
  )
}
