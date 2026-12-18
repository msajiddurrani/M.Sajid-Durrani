import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { SiteNavigation } from './components/SiteNavigation'
import { EditorialMasthead } from './components/EditorialMasthead'
import { About } from './components/About'
import { SelectedWork } from './components/SelectedWork'
import { Expertise } from './components/Expertise'
import { ExperienceEducation } from './components/ExperienceEducation'
import { ContactFooter } from './components/ContactFooter'
import { InteractionLayer } from './components/InteractionLayer'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  useLayoutEffect(() => {
    if (location.hash && !['#top', '#hero'].includes(location.hash)) return
    // Reset after child pin/layout setup as well as before React mounts.
    // Otherwise ScrollTrigger can restore a pre-reload scroll offset on refresh.
    ScrollTrigger.clearScrollMemory('manual')
    window.scrollTo(0, 0)
    ScrollTrigger.refresh()
  }, [])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null

    const tick = (time: number) => { lenis?.raf(time * 1000) }

    function onAnchorClick(event: MouseEvent) {
      if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      const href = anchor?.getAttribute('href')
      if (!href || href === '#') return
      const target = href === '#top' ? 0 : document.getElementById(href.slice(1))
      if (target === null) return
      event.preventDefault()
      history.pushState(null, '', href)
      lenis.scrollTo(target, { duration: 1.05 })
    }

    function teardown() {
      if (!lenis) return
      document.removeEventListener('click', onAnchorClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenis = null
    }

    function setup() {
      teardown()
      if (motion.matches) return
      lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        autoRaf: false,
      })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      document.addEventListener('click', onAnchorClick)
    }

    setup()
    motion.addEventListener('change', setup)
    return () => {
      motion.removeEventListener('change', setup)
      teardown()
    }
  }, [])
  return (
    <div id="top">
      <InteractionLayer />
      <a className="skip" href="#main">Skip to content</a>
      <SiteNavigation />
      <main id="main" tabIndex={-1}>
        <EditorialMasthead />
        <About />
        <SelectedWork />
        <Expertise />
        <ExperienceEducation />
      </main>
      <ContactFooter />
    </div>
  )
}
