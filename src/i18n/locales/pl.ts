import type { Messages } from './en'

const pl: Messages = {
  meta: {
    title: 'Okvir · Domy prefabrykowane z lekkiej stali i paneli ALC',
    description:
      'Projektujemy, produkujemy i montujemy domy w lekkiej konstrukcji stalowej. Dom o powierzchni 300 m² zmontowany w 30 dni i wykończony pod klucz.',
  },
  ui: {
    skip: 'Przejdź do treści',
    menu: 'Menu',
    home: 'Na górę strony',
    mainNav: 'Nawigacja główna',
    footerNav: 'Nawigacja w stopce',
    prevModel: 'Poprzedni model',
    nextModel: 'Następny model',
    language: 'Język',
  },
  brand: { descriptor: 'Domy prefabrykowane', region: 'Siedziba w Austrii, działamy na terenie całej Austrii' },
  nav: ['O nas', 'Co budujemy', 'Modele', 'Jak pracujemy', 'Materiały', 'Kontakt'],
  hero: { lines: ['Twój dom.', 'Szybciej.', 'Lepiej.'], cta: 'Dowiedz się więcej', catalogLabel: 'Najnowszy katalog', catalogTitle: 'Modele 2026' },
  about: {
    text: 'Projektujemy, produkujemy i montujemy domy w lekkiej konstrukcji stalowej z panelami ALC. Zajmujemy się wszystkim, od pierwszego szkicu i wizualizacji 3D po kuchnię, łazienki i elewację, i przekazujemy Ci dom gotowy do zamieszkania.',
    cta: 'Jak pracujemy',
    imageAlt: 'Nowoczesna willa z basenem',
  },
  specs: [
    { unit: 'stopni', label: 'Odporność na trzęsienia ziemi' },
    { unit: 'm/s', label: 'Odporność na wiatr' },
    { unit: 'godziny', label: 'Odporność ogniowa' },
    { unit: 'lat', label: 'Trwałość konstrukcji' },
    { unit: 'dni', label: 'Montaż budynku o powierzchni 300 m²' },
  ],
  buildings: {
    title: 'Co budujemy.',
    items: [
      { label: 'Luksusowe i modułowe wille', text: 'Wybierasz gotowy model z katalogu albo projektujemy nowy, w pełni dopasowany do Ciebie.', alt: 'Nowoczesna piętrowa willa' },
      { label: 'Budynki wielorodzinne', text: 'Budynki mieszkalne i apartamentowce na tej samej konstrukcji stalowej, w krótszym czasie budowy.', alt: 'Budynek mieszkalny z balkonami' },
      { label: 'Wykończenie pod klucz', text: 'Podłogi, kuchnie na wymiar, łazienki, okna i drzwi. Przekazujemy dom gotowy do zamieszkania.', alt: 'Urządzony salon' },
    ],
  },
  why: {
    eyebrow: 'Dlaczego my?',
    text: 'Budujemy z ocynkowanej stali i paneli ALC. Taki dom wytrzymuje trzęsienia ziemi do 8 stopni i wiatr do 60 m/s, jest odporny na ogień do 4 godzin i służy nawet 100 lat. Montaż jest suchy i szybki, a na budowie prawie nie powstają odpady.',
    modelsTitle: 'Gotowe modele.',
    modelsNote: 'Rzut i cena na zapytanie',
    model: 'Model',
  },
  process: {
    title: 'Jak pracujemy.',
    steps: [
      { title: 'Koncepcja', text: 'Rozmawiamy o działce, budżecie i o tym, jak żyjesz. Z tego powstaje pierwsza propozycja domu.' },
      { title: 'Projekt i wizualizacja 3D', text: 'Rysujemy rzuty i elewacje oraz przygotowujemy wizualizację 3D, dzięki czemu widzisz dom, zanim zacznie się budowa.' },
      { title: 'Przygotowanie techniczne', text: 'Inżynierowie opracowują konstrukcję, a elementy powstają w fabryce dokładnie według Twojego projektu.' },
      { title: 'Montaż', text: 'Gotowe elementy trafiają na plac budowy i są składane metodą suchą. Budynek o powierzchni 300 m² montujemy w 30 dni.' },
      { title: 'Wykończenie', text: 'Układamy podłogi, montujemy kuchnię, łazienki i elewację. Ty dostajesz klucze i się wprowadzasz.' },
    ],
  },
  materials: {
    title: 'Materiały.',
    intro: 'Oprócz konstrukcji dostarczamy i montujemy wszystko, czego potrzebuje dom, od pokrycia dachowego po kran w łazience.',
    groups: [
      { name: 'Dachy', text: 'Kompletne rozwiązania dla dachów skośnych i płaskich, razem z pokryciem dachowym.', items: ['Dachy skośne', 'Dachy płaskie', 'Pokrycia dachowe', 'Konstrukcja dachu z lekkiej stali'] },
      { name: 'Stolarka', text: 'Okna i drzwi, które dobrze uszczelniają i zatrzymują ciepło w domu.', items: ['Okna i drzwi PVC', 'Okna i drzwi aluminiowe', 'Antywłamaniowe drzwi wejściowe', 'Ocieplane drzwi wejściowe', 'Moskitiery'] },
      { name: 'Elewacje i okładziny', text: 'Okładziny zewnętrzne dobieramy do wyglądu, jaki chcesz uzyskać, i do klimatu, w którym stoi dom.', items: ['Płyty włóknowo-cementowe', 'Płyty warstwowe', 'Panele stalowe', 'Dekoracyjne panele PU', 'Panele EPS', 'Panele ALC do ścian zewnętrznych', 'Panele ALC do stropów'] },
      { name: 'Ściany i podłogi', text: 'Okładziny wewnętrzne i podłogi, które szybko się montuje i łatwo utrzymuje.', items: ['Wewnętrzne panele ścienne', 'Panele sufitowe', 'Panele laminowane', 'Podłogi SPC', 'Wodoodporne podłogi do łazienek'] },
      { name: 'Kuchnie', text: 'Kuchnie na wymiar pomieszczenia, z blatem z wybranego przez Ciebie materiału.', items: ['Kuchnie na wymiar', 'Blaty z kwarcu, akrylu lub marmuru', 'Zlewy i baterie', 'Szafki kuchenne'] },
      { name: 'Łazienki', text: 'Wyposażamy łazienkę kompleksowo, od płytek na ścianie po baterię przy umywalce.', items: ['Płytki ceramiczne', 'Ceramika sanitarna', 'Kabiny prysznicowe i wanny', 'Krany i baterie'] },
    ],
  },
  construction: {
    eyebrow: 'Konstrukcja',
    text: 'Ściany wypełniamy wełną szklaną i mineralną, dzięki czemu dom jest cieplejszy zimą, przyjemniejszy latem i cichszy. Stal ocynkowana nie rdzewieje, a termity nie mogą jej zaszkodzić. Elementy przyjeżdżają gotowe z fabryki i są składane metodą suchą.',
    imageAlt: 'Nowoczesny dom nocą, oświetlony od środka',
    cardTitle: 'Pobierz katalog modeli',
  },
  contact: {
    title: 'Wyślij zapytanie.',
    intro: 'Podaj lokalizację, przybliżoną powierzchnię i czego potrzebujesz. Jeśli masz już szkic lub projekt, wspomnij o tym w wiadomości.',
    regionLabel: 'Siedziba',
    form: {
      name: 'Imię i nazwisko',
      email: 'E-mail',
      phone: 'Telefon',
      location: 'Lokalizacja działki',
      locationPlaceholder: 'Miasto i kraj',
      type: 'Co budujesz',
      typePlaceholder: 'Wybierz',
      area: 'Przybliżona powierzchnia',
      areaPlaceholder: 'np. 180',
      message: 'Wiadomość',
      messagePlaceholder: 'Liczba kondygnacji, termin, szczególne życzenia…',
      submit: 'Wyślij zapytanie',
      note: 'Przycisk otwiera Twój program pocztowy z gotowym zapytaniem.',
      fallback: 'Jeśli program pocztowy się nie otworzył, napisz do nas na adres',
      subject: 'Zapytanie ofertowe',
      modelsGroup: 'Gotowe modele',
    },
    typeOptions: ['Willa', 'Budynek wielorodzinny', 'Apartamentowiec', 'Projekt indywidualny'],
    call: {
      title: 'Masz jeszcze pytania?',
      text: 'Zadzwoń do nas, a w krótkiej rozmowie sprawdzimy, co da się zrobić na Twojej działce.',
      cta: 'Zadzwoń',
    },
  },
  footer: {
    line: 'Domy prefabrykowane z lekkiej stali i paneli ALC, pod klucz.',
    imageAlt: 'Nowoczesny dom z drewnianą elewacją o zmierzchu',
    title: 'Twój dom czeka.',
    hint: 'Przewijaj dalej',
  },
}

export default pl
