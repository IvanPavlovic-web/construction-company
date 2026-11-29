import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

import { readConsent, useConsent } from '@/consent/consent'
import { LANG_KEY } from '@/consent/registry'
import { defaultLang, isLang, type LangCode } from './languages'
import en, { type Messages } from './locales/en'

/*
  Engleski je u glavnom bundle-u, ostali jezici se učitavaju tek kad ih neko izabere.
  Izbor se pamti u localStorage (samo uz pristanak), a može se zadati i linkom: ?lang=de
*/
const loaders = import.meta.glob<{ default: Messages }>(['./locales/*.ts', '!./locales/en.ts'])
const cache: Partial<Record<LangCode, Messages>> = { en }

async function load(code: LangCode): Promise<Messages> {
  const hit = cache[code]
  if (hit) return hit
  const mod = await loaders[`./locales/${code}.ts`]()
  cache[code] = mod.default
  return mod.default
}

/*
  Izbor jezika se trajno pamti SAMO uz pristanak za kategoriju "functional" (TKG 2021 § 165 st. 3).
  Bez pristanka izbor važi dok je stranica otvorena.
*/
function initialLang(): LangCode {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  if (readConsent()?.functional) {
    try {
      const saved = localStorage.getItem(LANG_KEY)
      if (isLang(saved)) return saved
    } catch {
      // localStorage nije dostupan (privatni režim), ostaje podrazumijevani jezik
    }
  }
  return defaultLang
}

type Ctx = { lang: LangCode; t: Messages; setLang: (code: LangCode) => void }

const I18nContext = createContext<Ctx>({ lang: defaultLang, t: en, setLang: () => {} })

export function I18nProvider({ children }: { children: ReactNode }) {
  // Jezik i tekst se mijenjaju zajedno, tek kad se prevod učita
  const [current, setCurrent] = useState<{ lang: LangCode; t: Messages }>({ lang: defaultLang, t: en })
  const [wanted, setWanted] = useState<LangCode>(initialLang)
  const canPersist = useConsent().allowed('functional')

  // Sprema se tek kad postoji pristanak (i odmah nakon što ga korisnik da); brisanje pri opozivu radi consent modul
  useEffect(() => {
    if (!canPersist) return
    try {
      localStorage.setItem(LANG_KEY, wanted)
    } catch {
      // ignorišemo, izbor važi do zatvaranja stranice
    }
  }, [canPersist, wanted])

  useEffect(() => {
    let alive = true
    load(wanted)
      .then((t) => alive && setCurrent({ lang: wanted, t }))
      .catch(() => alive && setCurrent({ lang: defaultLang, t: en }))
    return () => {
      alive = false
    }
  }, [wanted])

  useEffect(() => {
    document.documentElement.lang = current.lang
    document.title = current.t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', current.t.meta.description)
  }, [current])

  function setLang(code: LangCode) {
    setWanted(code)
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', code)
      window.history.replaceState(null, '', url)
    }
  }

  return <I18nContext.Provider value={{ ...current, setLang }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
