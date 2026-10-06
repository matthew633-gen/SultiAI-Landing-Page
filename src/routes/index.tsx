import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Features, HowItWorks, Modules, Situations, WhySultiAI } from '@/components/Sections'
import { Dialects, Progress, Voices } from '@/components/Interactive'
import { DownloadSection, Faq, Footer, Team, Technology } from '@/components/More'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  useReveal()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <WhySultiAI />
        <Features />
        <HowItWorks />
        <Modules />
        <Situations />
        <Dialects />
        <Voices />
        <Progress />
        <Technology />
        <DownloadSection />
        <Team />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
