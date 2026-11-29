import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'
import { SmoothScroll } from './components/smooth-scroll'
import { ConsentProvider } from './consent/consent'
import { I18nProvider } from './i18n/i18n'
import { LegalProvider } from './legal/legal'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Lenis je najspoljniji, da i dijalozi (LegalProvider) mogu da ga zaustave preko useLenis() */}
    <SmoothScroll>
      <ConsentProvider>
        <I18nProvider>
          <LegalProvider>
            <App />
          </LegalProvider>
        </I18nProvider>
      </ConsentProvider>
    </SmoothScroll>
  </StrictMode>,
)
