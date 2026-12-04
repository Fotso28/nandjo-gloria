import { createContext, useContext, useEffect, useState, Fragment } from 'react'
import { content } from './content.js'

const STORAGE_KEY = 'ngb-lang'
const LangContext = createContext(null)

// Langue par défaut : celle du navigateur (fr ou en).
// Un choix fait avec le bouton FR / EN est mémorisé et prend le dessus.
function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    /* stockage indisponible */
  }
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || 'fr']
  for (const l of prefs) {
    const code = String(l).toLowerCase().slice(0, 2)
    if (code === 'fr' || code === 'en') return code
  }
  return 'fr'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* stockage indisponible */
    }
  }

  return <LangContext.Provider value={{ lang, setLang, t: content[lang] }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
export const useT = () => useContext(LangContext).t

// Titre de l'onglet
export function usePageTitle(title) {
  const { t } = useLang()
  useEffect(() => {
    document.title = `${title} — Nandjo Gloria Bilingual · ${t.common.slogan}`
  }, [title, t])
}

// Transforme "De la {c:maternelle}" en texte avec mots colorés
const COLORS = { n: 'navy', t: 'teal', g: 'green', b: 'blue', c: 'coral', y: 'yellow' }
export function Rich({ text }) {
  const parts = String(text).split(/(\{[ntgbcy]:[^}]+\})/g)
  return parts.map((p, i) => {
    const m = p.match(/^\{([ntgbcy]):([^}]+)\}$/)
    if (m) {
      return (
        <span key={i} className={`c-${COLORS[m[1]]}`}>
          {m[2]}
        </span>
      )
    }
    return <Fragment key={i}>{p}</Fragment>
  })
}
