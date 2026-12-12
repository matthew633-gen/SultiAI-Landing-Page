import { useState } from 'react'
import { ArrowRight, Download, Github, Globe, Mic, ShieldCheck, Sparkles } from 'lucide-react'
import { DIALECTS, LANGUAGE_COUNT, LEVELS, LINKS, PHILIPPINE_LANGUAGE_COUNT, SITUATIONS, STARTERS, TAGLINES, VOICES } from '@/data/sultiai'

// Real entries from src/utils/bisayaWords.js (DICTIONARY)
const SAMPLE_TURNS = [
  { bisaya: 'Maayong buntag! Kumusta ka?', english: 'Good morning! How are you?', word: 'kumusta', pron: 'koo-MOOS-tah', meaning: 'How are you / hello' },
  { bisaya: 'Salamat kaayo sa tabang.', english: 'Thank you so much for the help.', word: 'salamat', pron: 'sah-LAH-mat', meaning: 'Thank you' },
  { bisaya: 'Lami kaayo ang pagkaon.', english: 'The food is really delicious.', word: 'pagkaon', pron: 'pag-KAH-on', meaning: 'Food' },
  { bisaya: 'Asa ka padulong?', english: 'Where are you headed?', word: 'asa', pron: 'ah-SAH', meaning: 'Where' },
  { bisaya: 'Maayo kaayo ang imong Bisaya.', english: 'Your Bisaya is very good.', word: 'maayo', pron: 'mah-AH-yoh', meaning: 'Good' },
]

export function Hero() {
  return (
    <section id="home" className="grain relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-mint/15 blur-[120px]" />
        <div className="absolute -right-20 top-40 h-[420px] w-[420px] rounded-full bg-brand/40 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-mint/30 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <div className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-white/75">
            <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
            AI Language Companion for Context-Aware Communication
          </div>

          <h1 className="mt-7 text-[clamp(2.7rem,6.4vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">
            Learn Bisaya.
            <br />
            <span className="font-display font-semibold italic text-gradient">Speak confidently.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/65">
            SultiAI is an AI-powered language companion that helps non-native speakers communicate naturally and
            confidently in real-world situations — not by translating word for word, but by understanding{' '}
            <em className="not-italic text-white">context</em>.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={LINKS.web} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Globe size={18} /> Open Web App <ArrowRight size={16} />
            </a>
            <a href={LINKS.apk} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Download size={17} /> Download APK
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Github size={17} /> View source
            </a>
          </div>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/45">
            <ShieldCheck size={15} className="text-mint" /> Web app + Android APK
            <span>·</span> Free — 5,000 AI tokens/month
            <span>·</span> Open source
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {DIALECTS.map((d) => (
                <span
                  key={d.id}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-gradient-to-br from-mint-soft to-brand text-sm font-bold text-ink"
                >
                  {d.name[0]}
                </span>
              ))}
            </div>
            <div className="text-sm leading-snug">
              <div className="font-semibold">One companion. {LANGUAGE_COUNT} languages.</div>
              <div className="text-white/50">{PHILIPPINE_LANGUAGE_COUNT} Philippine · 34 worldwide</div>
            </div>
          </div>
        </div>

        <PhonePreview />
      </div>

      <Stats />
      <TaglineMarquee />
    </section>
  )
}

function PhonePreview() {
  const [i, setI] = useState(0)
  const turn = SAMPLE_TURNS[i]

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="glass float absolute -left-10 top-20 z-20 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint/15 text-mint">
          <Mic size={17} />
        </span>
        <div className="text-sm leading-tight">
          <strong className="block">Voice Mode</strong>
          <small className="text-white/50">Say hello to begin</small>
        </div>
      </div>

      <div
        className="glass float absolute -right-8 bottom-24 z-20 hidden rounded-2xl px-4 py-3 shadow-2xl sm:block"
        style={{ animationDelay: '1.5s' }}
      >
        <div className="text-[10px] font-bold uppercase tracking-widest text-mint-soft">Word reveal</div>
        <div className="mt-1 font-display text-lg italic">{turn.word}</div>
        <div className="text-xs text-white/50">
          {turn.pron} · {turn.meaning}
        </div>
      </div>

      <div className="relative rounded-[2.8rem] border border-white/10 bg-gradient-to-b from-[#132539] to-[#0a1626] p-3 shadow-[0_40px_120px_-30px_rgba(32,214,199,0.45)]">
        <div className="relative overflow-hidden rounded-[2.3rem] bg-gradient-to-b from-[#07101F] via-[#081a2b] to-[#040B16] px-5 pb-6 pt-3">
          <div className="flex items-center justify-between px-2 text-[11px] font-semibold text-white/80">
            <span>9:41</span>
            <span className="h-6 w-24 rounded-full bg-black" />
            <span>5G ▮</span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-bold">
              <img src="/.netlify/images?url=/images/sulti-icon.png&w=44&fm=webp" width={22} height={22} alt="" className="rounded-md" />
              Sulti<span className="text-mint">AI</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-mint/10 px-2.5 py-1 text-[10px] font-semibold text-mint-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Listening...
            </span>
          </div>

          <div className="mt-6 text-center">
            <div className="text-xl font-bold">Hi! I'm SULTI</div>
            <span className="mt-2 inline-block rounded-full bg-gradient-to-r from-mint to-mint-soft px-3 py-1 text-[11px] font-bold text-ink">
              Your Bisaya AI Coach
            </span>
          </div>

          <div className="my-8 flex justify-center">
            <div className="orb flex h-28 w-28 items-center justify-center">
              <div className="wave flex items-center gap-1">
                {[0, 0.15, 0.3, 0.45, 0.6].map((d) => (
                  <span key={d} style={{ animationDelay: `${d}s`, background: '#04131a' }} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/[0.07] px-4 py-2.5">
              <div className="text-[10px] font-bold tracking-widest text-mint-soft">SULTI</div>
              <div className="text-sm font-semibold">{turn.bisaya}</div>
              <div className="text-xs text-white/50">{turn.english}</div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-1.5">
            {STARTERS.slice(0, 3).map((s) => (
              <span key={s} className="rounded-full border border-mint/20 px-2.5 py-1 text-[10px] text-white/70">
                {s}
              </span>
            ))}
          </div>

          <button
            onClick={() => setI((n) => (n + 1) % SAMPLE_TURNS.length)}
            className="mt-5 w-full rounded-full bg-white/[0.06] py-2.5 text-xs font-semibold text-white/80 transition hover:bg-white/10"
          >
            <Sparkles size={12} className="mr-1.5 inline text-mint" />
            Tap for another phrase
          </button>
        </div>
      </div>
      <p className="mt-4 text-center text-[11px] uppercase tracking-[0.2em] text-white/35">
        Recreated from the app's Voice Agents
      </p>
    </div>
  )
}

function Stats() {
  const stats = [
    { value: VOICES.length, label: 'AI coaches' },
    { value: LANGUAGE_COUNT, label: 'Languages' },
    { value: LEVELS.length, label: 'Journey levels' },
    { value: SITUATIONS.length, label: 'Scenario adventures' },
  ]
  return (
    <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-white/10 bg-white/[0.02] px-6 py-7 odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
            <div className="font-display text-4xl font-semibold text-mint-soft">{s.value}</div>
            <div className="mt-1 text-sm text-white/55">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TaglineMarquee() {
  const items = [...TAGLINES, ...TAGLINES]
  return (
    <div className="relative mt-16 overflow-hidden border-y border-white/5 py-5" aria-hidden>
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((t, k) => (
          <span key={k} className="flex items-center gap-12 font-display text-2xl italic text-white/35">
            {t} <span className="text-mint">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
