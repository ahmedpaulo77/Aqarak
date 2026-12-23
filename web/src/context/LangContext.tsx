import { createContext, ReactNode, useContext, useEffect, useState } from 'react'

export type Lang = 'ar' | 'en'

interface LangContextValue {
  lang: Lang
  isEn: boolean
  toggleLang: () => void
  tr: (ar: string, en: string) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('aqarak_lang')
    return saved === 'en' ? 'en' : 'ar'
  })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title =
      lang === 'ar'
        ? 'عقارك — إدارة أملاك بمستوى معماري'
        : 'Aqarak — Architectural-Grade Property Management'
    localStorage.setItem('aqarak_lang', lang)
  }, [lang])

  const value: LangContextValue = {
    lang,
    isEn: lang === 'en',
    toggleLang: () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')),
    tr: (ar, en) => (lang === 'ar' ? ar : en),
  }

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
