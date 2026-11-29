# Okvir · sajt za montažne kuće

React + Vite + TypeScript + Tailwind CSS v4. Dizajn prati Figma prototip (Austria). UI komponente su u shadcn formatu, istom koji koristi 21st.dev, pa svaku komponentu sa 21st.dev možete dodati jednom komandom.

## Pokretanje

```bash
npm install
npm run dev      # lokalni server na http://localhost:5173
npm run build    # produkcijski build u dist/
npm run preview  # pregled builda
```

`dist/` je već izgrađen i spreman za upload na bilo koji statički hosting (Netlify, Vercel, cPanel). Build koristi relativne putanje (`base: './'`), pa radi i iz podfoldera.

## Gdje se šta mijenja

| Šta | Fajl |
| --- | --- |
| Sav tekst, naziv firme, telefon, email, modeli, materijali, link kataloga | `src/content.ts` |
| Fotografije | `src/assets/img/` |
| Boje, fontovi, tipografska skala | `src/index.css` |
| Sekcije stranice | `src/components/sections/` |
| UI komponente (Button, Accordion, Select, Input…) | `src/components/ui/` |
| Favicon | `public/favicon.svg` |

Naziv **Okvir**, telefon `+387 00 000 000` i email `info@vasadomena.com` su privremeni. Zamijenite ih u `src/content.ts` (i naslov u `index.html`).

## Fotografije

Fotografije su trenutno isječene iz screenshotova Figma prototipa i služe samo kao privremene. Na desktopu su zato malo mekše. Zamijenite ih originalima (izvoz iz Figme ili renderi klijenta) pod istim imenima u `src/assets/img/`, ili promijenite import u `src/content.ts`. Preporuka je širina od bar 2000 px za `roofs.webp` (hero) i 1600 px za ostale.

## Katalog

Kartice "Najnoviji katalog" i "Preuzmite katalog modela" vode na `hero.catalog.href` u `src/content.ts`. Kad klijent pošalje PDF, stavite ga u `public/` i upišite putanju, npr. `./katalog-2026.pdf`. Ikona se tada sama mijenja u ikonu za preuzimanje.

## Dodavanje komponenti sa 21st.dev

`components.json` je podešen za shadcn CLI, a alias `@/` pokazuje na `src/`. Na stranici komponente na 21st.dev kopirajte install komandu, na primjer

```bash
npx shadcn@latest add "https://21st.dev/r/<autor>/<komponenta>"
```

Komponenta se instalira u `src/components/ui/` i automatski koristi boje sajta, jer su shadcn tokeni (`--primary`, `--background`, `--border`, `--ring`…) u `src/index.css` mapirani na paletu ispod.

## Dizajn sistem

| Token | Hex | Upotreba |
| --- | --- | --- |
| `--background` | `#F4F4F4` | osnovna pozadina |
| `--card` | `#FFFFFF` | forma |
| `--foreground` / `--ink` | `#111111` | tekst, tamne kartice, header |
| `--ink-raised` | `#1F1F1F` | kartica unutar tamne kartice |
| `--muted-foreground` | `#6B6B6B` | sekundarni tekst i oznake |
| `--secondary` | `#E6E8E8` | svijetla dugmad sa sjenkom |

Nebo u hero dijelu je CSS gradijent (`#2A7C86` do `#9EDFE3`) koji se pretapa u fotografiju.

Fontovi su lokalni preko Fontsource, bez poziva ka Google Fonts. **Inter Tight** je za naslove i velike paragrafe (zbijen tracking), **Inter** za tekst.

Tipografske klase `display-hero`, `statement`, `heading`, `title` i `eyebrow` su definisane u `src/index.css`.

## Ponašanje

Header ima dva stanja kao u prototipu. Preko hero fotografije je puna crna traka, a ispod nje samo monogram i dugme Meni. Klik na model u sekciji "Gotovi modeli" popunjava polje "Šta gradite" u formi.

Forma nema backend. Dugme sastavlja email sa svim poljima i otvara email program posjetioca (`mailto:`). Za slanje direktno sa sajta povežite `handleSubmit` u `src/components/sections/contact.tsx` sa Formspree, Resend ili vlastitim API-jem.
