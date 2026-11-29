import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

import { Modal } from '@/components/ui/modal'
import { useConsent } from '@/consent/consent'
import { LegalDocumentBody, legalTitles, type LegalDoc } from './documents'

/* Öffnet Impressum, Datenschutzerklärung usw. als Dialog statt als eigene Seite */

type Ctx = { openDoc: (doc: LegalDoc) => void }
const LegalContext = createContext<Ctx | null>(null)

export function LegalProvider({ children }: { children: ReactNode }) {
  const [doc, setDoc] = useState<LegalDoc | null>(null)
  const { openSettings } = useConsent()
  const value = useMemo<Ctx>(() => ({ openDoc: setDoc }), [])

  return (
    <LegalContext.Provider value={value}>
      {children}
      <Modal open={doc !== null} onClose={() => setDoc(null)} title={doc ? legalTitles[doc] : ''} eyebrow="Rechtliches" lang="de-AT">
        {doc && (
          <LegalDocumentBody
            doc={doc}
            onOpenSettings={() => {
              setDoc(null)
              openSettings()
            }}
          />
        )}
      </Modal>
    </LegalContext.Provider>
  )
}

export function useLegal() {
  const ctx = useContext(LegalContext)
  if (!ctx) throw new Error('useLegal muss innerhalb von <LegalProvider> verwendet werden')
  return ctx
}
