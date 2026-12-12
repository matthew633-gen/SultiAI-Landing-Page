import { useState } from 'react'
import { Flame, RefreshCw, Star, Trophy } from 'lucide-react'
import { ACHIEVEMENTS, DIALECTS, LEVELS, PHRASES, VOICES, XP_ACTIONS, type DialectId } from '@/data/sultiai'
import { SectionHead } from './Sections'

export function Dialects() {
  const [dialect, setDialect] = useState<DialectId>('cebuano')
  const [idx, setIdx] = useState(0)
  const phrases = PHRASES[dialect]
  const phrase = phrases[idx]
  const meta = DIALECTS.find((d) => d.id === dialect)!

  return (
    <section id="dialects" className="relative overflow-hidden border-y border-white/5 bg-deep py-24 lg:py-32">
      <div aria-hidden className="absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-mint/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHead
            eyebrow="Philippine languages"
            title={
              <>
                Different words. <span className="font-display italic text-gradient">Same warm welcome.</span>
              </>
            }
          >
            SultiAI's catalog covers 12 Philippine languages and 34 worldwide ones. Here's a taste — the same everyday
            phrases across three Visayan languages.
          </SectionHead>

          <div className="reveal mt-10 overflow-hidden rounded-3xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-[11px] uppercase tracking-widest text-white/45">
                <tr>
                  <th className="px-4 py-3 font-semibold">English</th>
                  {DIALECTS.map((d) => (
                    <th key={d.id} className="px-4 py-3 font-semibold">
                      {d.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PHRASES.cebuano.slice(0, 5).map((p, k) => (
                  <tr
                    key={p.english}
                    className={`cursor-pointer border-t border-white/5 transition hover:bg-white/[0.03] ${k === idx ? 'bg-mint/[0.06]' : ''}`}
                    onClick={() => setIdx(k)}
                  >
                    <td className="px-4 py-3 text-white/50">{p.english}</td>
                    {DIALECTS.map((d) => (
                      <td key={d.id} className={`px-4 py-3 ${d.id === dialect ? 'font-semibold text-mint-glow' : 'text-white/80'}`}>
                        {PHRASES[d.id][k].bisaya}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="reveal lg:pt-16">
          <div className="glass rounded-[2rem] p-6 sm:p-8">
            <div className="flex gap-1 rounded-full bg-black/30 p-1" role="tablist" aria-label="Choose a dialect">
              {DIALECTS.map((d) => (
                <button
                  key={d.id}
                  role="tab"
                  aria-selected={d.id === dialect}
                  onClick={() => setDialect(d.id)}
                  className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${
                    d.id === dialect ? 'bg-mint text-ink' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between text-xs text-white/45">
              <span>{meta.tagline}</span>
              <span className="font-mono">
                lang: {meta.code} · {idx + 1}/{phrases.length}
              </span>
            </div>

            <div key={dialect + idx} className="mt-6 min-h-[170px] animate-[fadeUp_.5s_ease]">
              <h3 className="font-display text-[clamp(2.2rem,5vw,3.4rem)] font-semibold italic leading-tight">{phrase.bisaya}</h3>
              <p className="mt-2 text-lg text-white/65">{phrase.english}</p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-mint/10 px-4 py-2 font-mono text-sm text-mint-glow">
                /{phrase.pronunciation}/
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {phrases.map((p, k) => (
                <button
                  key={p.bisaya + k}
                  onClick={() => setIdx(k)}
                  aria-label={p.english}
                  className={`h-2 rounded-full transition-all ${k === idx ? 'w-8 bg-mint' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>

            <button
              onClick={() => setIdx((n) => (n + 1) % phrases.length)}
              className="btn btn-ghost mt-8 w-full justify-center text-sm"
            >
              <RefreshCw size={15} /> Try another phrase
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-white/35">
            Sample phrases and stress guides across three Visayan languages
          </p>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </section>
  )
}

export function Voices() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHead
        eyebrow="AI coaches"
        title={
          <>
            Choose who you <span className="font-display italic text-gradient">talk with.</span>
          </>
        }
      >
        The Sulti AI hub ships five specialized coaches — each with its own role, personality, and conversation style.
      </SectionHead>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VOICES.map((v, k) => (
          <article key={v.name} className="reveal rounded-3xl border border-white/10 bg-white/[0.02] p-6">
            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full font-display text-xl italic text-ink"
                style={{ background: ['#5EEAD4', '#7CF7E8', '#FFB347', '#FFD76A'][k] }}
              >
                {v.name[0]}
              </span>
              <div className="wave flex h-6 items-center gap-[3px]" aria-hidden>
                {[0, 0.2, 0.4, 0.1, 0.3].map((d, j) => (
                  <span key={j} style={{ animationDelay: `${d + k * 0.1}s`, width: 3 }} />
                ))}
              </div>
            </div>
            <h3 className="mt-5 text-xl font-bold">{v.name}</h3>
            <p className="text-sm text-mint-soft">{v.style}</p>
            <p className="mt-2 text-sm text-white/55">{v.personality}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Progress() {
  const max = LEVELS.at(-1)!.xp
  return (
    <section id="progress" className="border-y border-white/5 bg-deep py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          eyebrow="Gamified learning"
          title={
            <>
              From Foundations to <span className="font-display italic text-gradient">Language Mastery.</span>
            </>
          }
        >
          Earn XP for every lesson, scenario, and voice turn across the Cebuano, Filipino, and English journeys. Keep your streak alive and unlock badges as you go.
        </SectionHead>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="reveal rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-white/70">
              <Star size={16} className="text-star" /> {LEVELS.length} journey levels
            </div>
            <ol className="mt-6 space-y-3">
              {LEVELS.map((l, k) => (
                <li key={l.label} className="grid grid-cols-[2rem_7.5rem_1fr_4.5rem] items-center gap-3 text-sm">
                  <span className="font-display italic text-white/40">{k + 1}</span>
                  <span className="font-semibold">{l.label}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-white/5">
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${Math.max(3, (l.xp / max) * 100)}%`, background: l.color }}
                    />
                  </span>
                  <span className="text-right font-mono text-xs text-white/50">{l.xp.toLocaleString()} XP</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="reveal rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-white/70">
              <Flame size={16} className="text-sun" /> Earning XP
            </div>
            <ul className="mt-6 divide-y divide-white/5">
              {XP_ACTIONS.map((a) => (
                <li key={a.action} className="flex justify-between py-2.5 text-sm">
                  <span className="text-white/70">{a.action}</span>
                  <span className="font-mono font-semibold text-mint-glow">+{a.xp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reveal mt-5 flex flex-wrap gap-3">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title} className="flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3">
              <Trophy size={16} className="text-star" />
              <div className="leading-tight">
                <div className="text-sm font-semibold">{a.title}</div>
                <div className="text-xs text-white/45">{a.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
