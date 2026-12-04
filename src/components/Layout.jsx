import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from '../Icons.jsx'
import Doodle from './Doodle.jsx'
import { useLang } from '../i18n.jsx'
import { img, NAV_KEYS, PHONES, ROUTES, whatsappUrl } from '../data.js'

function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={`lang ${className}`} role="group" aria-label="Langue / Language">
      {['fr', 'en'].map((l) => (
        <button
          key={l}
          type="button"
          className={lang === l ? 'is-active' : ''}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          aria-label={l === 'fr' ? 'Français' : 'English'}
          lang={l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to={ROUTES.home} className="brand" aria-label={t.nav.homeLabel}>
          <img src={img('logo')} alt="" width="56" height="56" />
          <span className="brand__text">
            <span className="brand__name">
              <span className="c-navy">Nandjo</span> <span className="c-coral">Gloria</span>{' '}
              <span className="c-green">Bilingual</span>
            </span>
            <span className="brand__tag">{t.common.slogan}</span>
          </span>
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label={t.nav.mainNav}>
          {NAV_KEYS.map((k) => (
            <NavLink key={k} to={ROUTES[k]} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              {t.nav[k]}
            </NavLink>
          ))}
          <LangSwitch className="lang--mobile" />
          <NavLink to={ROUTES.enrol} className="btn btn--teal nav__cta">
            <Icon name="calendar" size={18} /> {t.nav.enrol}
          </NavLink>
        </nav>

        <div className="header__tools">
          <LangSwitch className="lang--desktop" />
          <button
            className="burger"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <svg className="footer__wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C 360 90, 720 0, 1080 40 S 1440 60, 1440 40 L1440 0 L0 0 Z" fill="var(--cream)" />
      </svg>
      <Doodle name="plane" color="yellow" className="footer__doodle" strokeWidth={2.5} />
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={img('logo')} alt="Logo Nandjo Gloria Bilingual" width="88" height="88" loading="lazy" />
          <div>
            <strong>Nandjo Gloria Bilingual</strong>
            <span className="footer__slogan">{t.common.slogan}</span>
            <span className="footer__motto">{t.common.motto}</span>
            <p>{t.footer.text}</p>
          </div>
        </div>
        <nav className="footer__col" aria-label={t.footer.footerNav}>
          <h3>{t.footer.navTitle}</h3>
          <Link to={ROUTES.home}>{t.nav.home}</Link>
          {NAV_KEYS.map((k) => (
            <Link key={k} to={ROUTES[k]}>
              {t.nav[k]}
            </Link>
          ))}
          <Link to={ROUTES.enrol}>{t.nav.enrol}</Link>
        </nav>
        <div className="footer__col">
          <h3>{t.footer.contactTitle}</h3>
          <span className="footer__line">
            <Icon name="pin" size={18} /> {t.common.address}
          </span>
          {PHONES.map((p) => (
            <a key={p.intl} className="footer__line" href={`tel:+${p.intl}`}>
              <Icon name="phone" size={18} /> (+237) {p.display}
            </a>
          ))}
          <a className="footer__line" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
          <span className="footer__line">
            <Icon name="clock" size={18} />
            <span>
              {t.contact.info.hoursLines.map((l) => (
                <span key={l} className="footer__hours">
                  {l}
                </span>
              ))}
            </span>
          </span>
        </div>
        <p className="footer__copy">
          © {new Date().getFullYear()} Nandjo Gloria Bilingual — {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}

function useRouteEffects() {
  const { pathname } = useLocation()
  const { lang } = useLang()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname, lang])
}

export default function Layout() {
  useRouteEffects()
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
