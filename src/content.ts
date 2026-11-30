/*
  Podaci koji ne zavise od jezika: naziv firme, telefon, email, slike, link kataloga.
  Sav tekst je u src/i18n/locales/<jezik>.ts (en.ts je izvor, ostali jezici prate istu strukturu).
  Naziv firme, telefon i email se upisuju u src/config/company.ts. Link kataloga je ispod.
*/
import apartments from '@/assets/img/apartments.webp'
import bungalow from '@/assets/img/bungalow.webp'
import cube from '@/assets/img/cube.webp'
import footerHouse from '@/assets/img/footer-house.jpg'
import interior from '@/assets/img/interior.webp'
import night from '@/assets/img/night.webp'
import placeholderModel6 from '@/assets/img/placeholder-model-6.webp'
import placeholderModel7 from '@/assets/img/placeholder-model-7.webp'
import placeholderModel8 from '@/assets/img/placeholder-model-8.webp'
import placeholderModel9 from '@/assets/img/placeholder-model-9.webp'
// Privremena hero slika: Unsplash, autor gonzz (unsplash.com/photos/X7kXiYFt8TI)
import heroHouse from '@/assets/img/hero-house.webp'
import villaPool from '@/assets/img/villa-pool.webp'
import villaWhite from '@/assets/img/villa-white.webp'
import woodGable from '@/assets/img/wood-gable.webp'
import { company } from '@/config/company'
import { useI18n } from '@/i18n/i18n'

// Kontakt podaci dolaze iz src/config/company.ts (jedan izvor za sajt i pravne tekstove)
const brandInfo = {
  name: company.brandName,
  initial: company.brandName.charAt(0),
  phone: company.phone,
  phoneHref: company.phoneHref,
  email: company.email,
}

// Kad klijent pošalje PDF, stavite ga u public/ i upišite npr. './katalog-2026.pdf'
const catalogHref = '#modeli'

// Redoslijed mora odgovarati nizu `nav` u prevodima
const navIds = ['o-nama', 'objekti', 'modeli', 'proces', 'materijali', 'kontakt']

const specValues = ['8', '60', '4', '100', '30']
const buildingImages = [villaWhite, apartments, interior]
const models = [
  { name: 'Versailles', image: woodGable },
  { name: 'Belford', image: cube },
  { name: 'Amency', image: villaWhite },
  { name: 'Nantes', image: bungalow },
  { name: 'Rabat', image: night },
  /*
    PRIVREMENO (placeholder) – prije produkcije zamijeniti pravim modelima iz kataloga:
    slike su sa Unsplash-a (besplatna Unsplash licenca, sačuvane lokalno da sajt ne šalje zahtjeve trećoj strani),
    a nazivi su izmišljeni samo za razvoj. Zamijenite fajlove placeholder-model-*.webp i nazive ispod.
    Izvori (Unsplash):
      placeholder-model-6  Arthur BAUDRY      unsplash.com/photos/4vioYQ9Nn9Y
      placeholder-model-7  John Fornander     unsplash.com/photos/Id7u0EkTjBE
      placeholder-model-8  Salvo Media LLC    unsplash.com/photos/mledaZ8XtVM
      placeholder-model-9  Michael Brown      unsplash.com/photos/cUoXTLVFQ9M
  */
  { name: 'Lyon', image: placeholderModel6 },
  { name: 'Cannes', image: placeholderModel7 },
  { name: 'Annecy', image: placeholderModel8 },
  { name: 'Toulon', image: placeholderModel9 },
]
const materialIds = ['krovovi', 'stolarija', 'fasade', 'zidovi-podovi', 'kuhinje', 'kupatila']
// Vrijednosti polja "Šta gradite", redoslijed prati `contact.typeOptions` u prevodima
const typeIds = ['villa', 'multi', 'apartment', 'custom']

export function useContent() {
  const { t } = useI18n()

  return {
    brand: { ...brandInfo, ...t.brand },
    ui: t.ui,
    nav: navIds.map((id, i) => ({ id, label: t.nav[i] })),
    hero: {
      lines: t.hero.lines,
      cta: t.hero.cta,
      image: heroHouse,
      catalog: { label: t.hero.catalogLabel, title: t.hero.catalogTitle, image: cube, href: catalogHref },
    },
    about: { ...t.about, image: villaPool },
    specs: specValues.map((value, i) => ({ value, ...t.specs[i] })),
    buildings: {
      title: t.buildings.title,
      items: t.buildings.items.map((item, i) => ({ ...item, image: buildingImages[i] })),
    },
    why: { ...t.why, models },
    process: t.process,
    materials: {
      ...t.materials,
      groups: t.materials.groups.map((g, i) => ({ ...g, id: materialIds[i] })),
    },
    construction: { ...t.construction, image: night, catalogHref },
    contact: {
      ...t.contact,
      typeOptions: typeIds.map((id, i) => ({ value: id, label: t.contact.typeOptions[i] })),
    },
    footer: { ...t.footer, image: footerHouse },
  }
}

export type Content = ReturnType<typeof useContent>
