import type { ReactNode } from 'react'
import { Bot, Brain, Languages, Lightbulb, Mic, Route, ScanLine, Sparkles, Trophy, Users, Watch } from 'lucide-react'
import {
  CORE_LOOP,
  FEATURES,
  JOURNEY,
  MODULES,
  PLACES,
  SITUATIONS,
  SULTI_FLOW,
  TRANSLATOR_FLOW,
  UNDERSTANDING,
} from '@/data/sultiai'

export function SectionHead({ eyebrow, title, children, center }: { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div className={`reveal max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-mint-soft" /> {eyebrow}
      </span>
      <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.3rem)] font-bold leading-[1.04] tracking-[-0.03em]">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-white/60">{children}</p>}
    </div>
  )
}

export function WhySultiAI() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHead
        eyebrow="Not just a translator"
        title={
          <>
            Language is more than <span className="font-display italic text-gradient">memorizing words.</span>
          </>
        }
      >
        Real communication requires understanding {UNDERSTANDING.slice(0, -1).join(', ').toLowerCase()}, and{' '}
        {UNDERSTANDING.at(-1)?.toLowerCase()}. SultiAI is designed around this principle.
      </SectionHead>

      <div className="mt-14 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-white/40">Traditional translator</div>
          <Flow items={TRANSLATOR_FLOW} muted />
          <p className="mt-8 text-sm text-white/45">One word in, one word out. Context, tone and culture get lost along the way.</p>
        </div>
        <div className="reveal relative overflow-hidden rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/[0.12] via-transparent to-brand/20 p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-mint-soft">SultiAI</div>
          <Flow items={SULTI_FLOW} />
          <p className="mt-8 text-sm text-white/65">
            SultiAI doesn't aim to replace human conversation. It provides contextual guidance while you gradually become a
            more independent, confident speaker.
          </p>
        </div>
      </div>

      <div className="reveal mt-5 rounded-3xl border border-white/10 p-8">
        <div className="text-xs font-bold uppercase tracking-widest text-white/40">Your journey</div>
        <ol className="mt-5 grid gap-3 md:grid-cols-5">
          {JOURNEY.map((j, k) => (
            <li key={j} className="relative rounded-2xl bg-white/[0.03] p-4">
              <span className="font-display text-sm italic text-mint">0{k + 1}</span>
              <div className="mt-1 font-semibold leading-snug">{j}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Flow({ items, muted }: { items: string[]; muted?: boolean }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      {items.map((it, k) => (
        <span key={it} className="flex items-center gap-2">
          <span
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${
              muted ? 'bg-white/[0.06] text-white/60' : 'bg-mint/15 text-mint-glow'
            }`}
          >
            {it}
          </span>
          {k < items.length - 1 && <span className={muted ? 'text-white/25' : 'text-mint/60'}>→</span>}
        </span>
      ))}
    </div>
  )
}

const ICONS = { mic: Mic, brain: Brain, lightbulb: Lightbulb, languages: Languages, bot: Bot, sparkles: Sparkles, users: Users, trophy: Trophy, scan: ScanLine, route: Route, watch: Watch }

export function Features() {
  return (
    <section id="features" className="relative border-t border-white/5 bg-deep py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          eyebrow="Features"
          title={
            <>
              Everything you need for <span className="font-display italic text-gradient">real conversations.</span>
            </>
          }
        >
          Speech recognition, context understanding, and response suggestions — wrapped in a friendly AI companion that
          adapts to you.
        </SectionHead>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, k) => {
            const Icon = ICONS[f.icon]
            return (
              <article
                key={f.title}
                className="reveal group rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition hover:-translate-y-1 hover:border-mint/30 hover:bg-mint/[0.04]"
                style={{ transitionDelay: `${(k % 4) * 70}ms` }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint/10 text-mint transition group-hover:bg-mint group-hover:text-ink">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-bold leading-snug">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            eyebrow="Core principle"
            title={
              <>
                Speak. Understand. <span className="font-display italic text-gradient">Learn.</span>
              </>
            }
          >
            Every conversation runs through the same loop — from your voice to a natural response you can actually use.
          </SectionHead>
          <div className="reveal mt-8 flex flex-wrap gap-2">
            {PLACES.map((p) => (
              <span key={p} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/65">
                {p}
              </span>
            ))}
          </div>
        </div>

        <ol className="relative space-y-3">
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-mint/60 via-mint/20 to-transparent" />
          {CORE_LOOP.map((s, k) => (
            <li key={s.step} className="reveal relative flex gap-5 rounded-3xl border border-white/10 bg-white/[0.02] p-5">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-lg italic text-mint ring-1 ring-mint/30">
                {String(k + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-bold">{s.step}</h3>
                <p className="mt-1 text-white/55">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Modules() {
  return (
    <section id="modules" className="relative border-y border-white/5 bg-deep py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            eyebrow="Learn tab"
            title={
              <>
                {MODULES.length} modules. <span className="font-display italic text-gradient">One companion.</span>
              </>
            }
          >
            The full learning toolkit inside SultiAI — web app and Android APK — from AI coaches to the Living Lexicon.
          </SectionHead>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((m, k) => (
            <div key={m.title} className="reveal group bg-deep p-6 transition hover:bg-[#0a1a2b]">
              <span className="font-display text-sm italic text-white/30 group-hover:text-mint">{String(k + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-lg font-bold">{m.title}</h3>
              <p className="mt-1 text-sm text-white/50">{m.body}</p>
            </div>
          ))}
          <div className="flex flex-col justify-between bg-gradient-to-br from-mint/20 to-brand/30 p-6 lg:col-span-3">
            <Sparkles className="text-mint-glow" />
            <p className="mt-6 max-w-md text-lg font-semibold">
              Daily goals, weekly progress and a pronunciation ring keep your learning moving every day.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Situations() {
  return (
    <section id="situations" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHead
        eyebrow="Scenario practice"
        center
        title={
          <>
            Roleplay the moments <span className="font-display italic text-gradient">that matter.</span>
          </>
        }
      >
        {SITUATIONS.length} real-life situations power the tutor lessons, practice phrases, roleplays and Voice Mode context.
      </SectionHead>

      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SITUATIONS.map((s) => (
          <article
            key={s.label}
            className="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/25"
          >
            <span
              aria-hidden
              className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl transition group-hover:opacity-50"
              style={{ background: s.color }}
            />
            <div className="flex items-center justify-between">
              <span className="text-3xl">{s.emoji}</span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
                {s.level}
              </span>
            </div>
            <h3 className="mt-4 font-bold">{s.label}</h3>
            <p className="text-sm text-white/45">{s.desc}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{s.roleplay}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
