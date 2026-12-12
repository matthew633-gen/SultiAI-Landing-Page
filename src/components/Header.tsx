import { useEffect, useState } from 'react'
import { Download, Github, Globe, Menu, X } from 'lucide-react'
import { LINKS } from '@/data/sultiai'

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#modules', label: 'Modules' },
  { href: '#dialects', label: 'Dialects' },
  { href: '#technology', label: 'AI Technology' },
  { href: '#team', label: 'Team' },
  { href: '#faq', label: 'FAQ' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/5 bg-ink/85 backdrop-blur-xl' : ''
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-6 px-5 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5 font-bold" aria-label="SultiAI home">
          <img src="/.netlify/images?url=/images/sulti-icon.png&w=72&fm=webp" width={36} height={36} alt="" className="rounded-xl" />
          <span className="text-lg tracking-tight">
            Sulti<span className="text-mint">AI</span>
          </span>
        </a>

        <nav className="ml-6 hidden flex-1 items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3 py-2 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:text-white sm:flex"
            aria-label="SultiAI on GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={LINKS.apk}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-white/70 transition hover:text-white sm:flex"
          >
            <Download size={15} /> APK
          </a>
          <a href={LINKS.web} target="_blank" rel="noreferrer" className="btn btn-primary !px-4 !py-2.5 text-sm">
            <Globe size={15} /> Open App
          </a>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/5 px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3.5 text-white/80"
            >
              {n.label}
            </a>
          ))}
          <a href={LINKS.web} target="_blank" rel="noreferrer" className="block py-3.5 text-white/80">
            Open Web App
          </a>
          <a href={LINKS.apk} target="_blank" rel="noreferrer" className="block py-3.5 text-white/80">
            Download APK
          </a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="block py-3.5 text-white/80">
            GitHub
          </a>
        </nav>
      )}
    </header>
  )
}
