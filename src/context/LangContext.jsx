import { createContext, useContext, useState, useCallback } from 'react'

const LangContext = createContext(null)

const STORAGE_KEY = 'eia_language'

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) || 'en' } catch { return 'en' }
  })

  const setLang = useCallback((l) => {
    setLangState(l)
    try { localStorage.setItem(STORAGE_KEY, l) } catch {}
  }, [])

  const toggle = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'))
  }, [setLang])

  return (
    <LangContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  )
}

/** Hook — use inside any component */
export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
