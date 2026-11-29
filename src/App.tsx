import { useState } from 'react'
import { useLenis } from 'lenis/react'

import { About } from '@/components/sections/about'
import { Buildings } from '@/components/sections/buildings'
import { Construction } from '@/components/sections/construction'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Materials } from '@/components/sections/materials'
import { Process } from '@/components/sections/process'
import { SiteFooter } from '@/components/sections/site-footer'
import { SiteHeader } from '@/components/sections/site-header'
import { Why } from '@/components/sections/why'
import { GradualBlur } from '@/components/ui/gradual-blur'
import { useContent } from '@/content'
import { CookieBanner, CookieSettings } from '@/legal/cookie-consent'

export default function App() {
  const { ui } = useContent()
  // Vrijednost ne zavisi od jezika ('villa', 'model:Versailles'...), pa izbor ostaje i kad se promijeni jezik
  const [projectType, setProjectType] = useState('')
  const lenis = useLenis()

  function pickModel(model: string) {
    setProjectType(`model:${model}`)
    const target = document.getElementById('kontakt')
    if (!target) return
    // Lenis skroluje glatko i poštuje scroll-margin-top; bez njega (smanjene animacije) obični scroll
    if (lenis) lenis.scrollTo(target)
    else target.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        {ui.skip}
      </a>
      {/* Rano u DOM-u, da ga tastatura dosegne odmah nakon linka za preskakanje */}
      <CookieBanner />
      <CookieSettings />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Buildings />
        <Why onPickModel={pickModel} />
        <Process />
        <Materials />
        <Construction />
        <Contact type={projectType} onTypeChange={setProjectType} />
      </main>
      <SiteFooter />
      {/* Zamućenje na dnu ekrana: počinje poslije hero sekcije, nestaje na kraju stranice */}
      <GradualBlur />
    </>
  )
}
