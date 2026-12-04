import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icons.jsx'
import Doodle from './Doodle.jsx'
import { Rich, useLang } from '../i18n.jsx'
import { img, PHONES, ROUTES, whatsappUrl } from '../data.js'

export function Petals({ className = '' }) {
  const leaves = [
    { c: 'var(--yellow)', r: -62, x: 120, y: 30, s: 1.1 },
    { c: 'var(--teal)', r: -28, x: 150, y: 70, s: 1.25 },
    { c: 'var(--coral)', r: 8, x: 160, y: 140, s: 1.15 },
    { c: 'var(--green)', r: 40, x: 140, y: 205, s: 1 },
    { c: 'var(--blue)', r: -95, x: 70, y: 40, s: 0.85 },
    { c: 'var(--pink)', r: 70, x: 110, y: 255, s: 0.8 },
  ]
  return (
    <svg className={`petals ${className}`} viewBox="0 0 260 320" aria-hidden="true">
      {leaves.map((l, i) => (
        <path
          key={i}
          d="M0 0 C 25 -38, 85 -38, 110 0 C 85 38, 25 38, 0 0 Z"
          fill={l.c}
          opacity="0.9"
          transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}
        />
      ))}
    </svg>
  )
}

export function Eyebrow({ children, dot = '', center = false, light = false }) {
  return (
    <p className={`eyebrow ${center ? 'eyebrow--center' : ''} ${light ? 'eyebrow--light' : ''}`}>
      <span className={`dot ${dot ? `dot--${dot}` : ''}`} /> {children}
    </p>
  )
}

export function SectionHead({ eyebrow, title, lead, dot }) {
  return (
    <div className="section__head reveal">
      {eyebrow && (
        <Eyebrow dot={dot} center>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="title">
        <Rich text={title} />
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}

export function SectionHeadLeft({ eyebrow, title, dot = 'green' }) {
  return (
    <>
      {eyebrow && <Eyebrow dot={dot}>{eyebrow}</Eyebrow>}
      <h2 className="title">
        <Rich text={title} />
      </h2>
    </>
  )
}

export function PageHero({ title, lead, image, imageAlt, crumb, doodle = 'book' }) {
  const { t } = useLang()
  return (
    <section className={`page-hero ${image ? '' : 'page-hero--plain'}`}>
      <Doodle name="plane" color="coral" className="page-hero__plane" />
      <Doodle name={doodle} color="green" className="page-hero__doodle" />
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <Link to={ROUTES.home}>{t.common.breadcrumbHome}</Link>
            <span aria-hidden="true">/</span>
            <span>{crumb}</span>
          </nav>
          <h1 className="page-hero__title">
            <Rich text={title} />
          </h1>
          <p className="hero__lead">{lead}</p>
        </div>
        {image && (
          <div className="page-hero__visual">
            <Petals className="petals--page" />
            <div className="page-hero__photo">
              <img src={img(image)} alt={imageAlt} />
            </div>
          </div>
        )}
      </div>
      <svg className="hero__wave hero__wave--small" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 50 C 240 100, 480 10, 760 45 S 1200 100, 1440 40 L1440 120 L0 120 Z" fill="var(--teal-soft)" />
        <path d="M0 75 C 300 115, 560 30, 820 70 S 1240 115, 1440 70 L1440 120 L0 120 Z" fill="#fff" />
      </svg>
    </section>
  )
}

export function CtaBand() {
  const { t } = useLang()
  const c = t.cta
  return (
    <section className="section enrol">
      <div className="container">
        <div className="enrol__card reveal">
          <Petals className="petals--enrol" />
          <Doodle name="star" color="white" className="enrol__doodle enrol__doodle--star" />
          <Doodle name="plane" color="white" className="enrol__doodle enrol__doodle--plane" />
          <div className="enrol__copy">
            <Eyebrow dot="yellow" light>
              {c.eyebrow}
            </Eyebrow>
            <h2 className="title title--light">{c.title}</h2>
            <p className="lead lead--light">{c.text}</p>
            <div className="enrol__actions">
              <Link to={ROUTES.enrol} className="btn btn--white">
                {c.primary} <Icon name="arrow" size={18} />
              </Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                <Icon name="whatsapp" size={20} /> {c.secondary}
              </a>
            </div>
          </div>
          <div className="enrol__photo">
            <img src={img('groupe-1')} alt={c.imgAlt} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function CheckList({ items, color = 'teal' }) {
  return (
    <ul className="checks">
      {items.map((p) => (
        <li key={p}>
          <span className={`checks__icon bg-${color}`}>
            <Icon name="check" size={14} strokeWidth={3} />
          </span>
          {p}
        </li>
      ))}
    </ul>
  )
}

export function Gallery({ items, layout = 'mosaic' }) {
  const { t, lang } = useLang()
  const g = t.gallery
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback(
    (dir) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  return (
    <>
      <div className={`gallery__grid gallery__grid--${layout}`}>
        {items.map((it, i) => (
          <button
            key={it.image}
            className={`gallery__item g-${i % 12}`}
            onClick={() => setIndex(i)}
            aria-label={`${g.enlarge} : ${it[lang]}`}
          >
            <img src={img(it.image)} alt={it[lang]} loading="lazy" />
          </button>
        ))}
      </div>

      {index !== null && items[index] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={g.dialog} onClick={close}>
          <button className="lightbox__btn lightbox__close" onClick={close} aria-label={g.close}>
            <Icon name="close" size={26} />
          </button>
          <button
            className="lightbox__btn lightbox__prev"
            onClick={(e) => {
              e.stopPropagation()
              step(-1)
            }}
            aria-label={g.prev}
          >
            <Icon name="left" size={28} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={img(items[index].image)} alt={items[index][lang]} />
            <figcaption>{items[index][lang]}</figcaption>
          </figure>
          <button
            className="lightbox__btn lightbox__next"
            onClick={(e) => {
              e.stopPropagation()
              step(1)
            }}
            aria-label={g.next}
          >
            <Icon name="right" size={28} />
          </button>
        </div>
      )}
    </>
  )
}

function buildMessage(f, kind, data) {
  const m = f.msg
  const line = (label, value) => (value ? `*${label} :* ${value}` : null)
  return [
    `*${kind === 'enrol' ? m.enrol : m.info} — ${m.site}*`,
    '',
    line(m.parent, data.parent),
    line(m.tel, data.tel),
    line(m.child, data.enfant),
    line(m.age, data.age),
    line(m.level, data.niveau),
    data.message ? `\n*${m.message} :*\n${data.message}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

export function ContactForm({ kind = 'info', title, text }) {
  const { t } = useLang()
  const f = t.form
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(
      [...new FormData(e.currentTarget).entries()].map(([k, v]) => [k, String(v).trim()])
    )
    const url = whatsappUrl(buildMessage(f, kind, data))
    setSent(url)
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
  }

  return (
    <form className="contact__form reveal" onSubmit={onSubmit}>
      <Doodle name="pencil" color="yellow" className="form__doodle" />
      {sent ? (
        <div className="form__done" role="status">
          <span className="feature__icon bg-whatsapp">
            <Icon name="whatsapp" size={30} />
          </span>
          <h3>{f.doneTitle}</h3>
          <p>{f.doneText}</p>
          <a className="btn btn--teal" href={sent} target="_blank" rel="noopener noreferrer">
            {f.reopen} <Icon name="arrow" size={18} />
          </a>
          <button type="button" className="btn btn--outline" onClick={() => setSent(false)}>
            {f.again}
          </button>
        </div>
      ) : (
        <>
          <h3>{title}</h3>
          {text && <p className="form__intro">{text}</p>}
          <div className="form__row">
            <label>
              {f.parent}
              <input name="parent" required autoComplete="name" />
            </label>
            <label>
              {f.tel}
              <input name="tel" type="tel" required autoComplete="tel" />
            </label>
          </div>
          <div className="form__row">
            <label>
              {f.child}
              <input name="enfant" required={kind === 'enrol'} />
            </label>
            {kind === 'enrol' ? (
              <label>
                {f.age}
                <input name="age" inputMode="numeric" />
              </label>
            ) : (
              <LevelSelect f={f} />
            )}
          </div>
          {kind === 'enrol' && <LevelSelect f={f} required />}
          <label>
            {f.message}
            <textarea name="message" rows="4" placeholder={f.messagePlaceholder} />
          </label>
          <button type="submit" className="btn btn--whatsapp btn--block">
            <Icon name="whatsapp" size={20} /> {f.submit}
          </button>
          <p className="form__note">{f.note}</p>
        </>
      )}
    </form>
  )
}

function LevelSelect({ f, required = false }) {
  return (
    <label>
      {f.level}
      <select name="niveau" defaultValue="" required={required}>
        <option value="" disabled>
          {f.choose}
        </option>
        <optgroup label={f.nurseryGroup}>
          {f.nurseryLevels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </optgroup>
        <optgroup label={f.primaryGroup}>
          {f.primaryLevels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </optgroup>
      </select>
    </label>
  )
}

export function ContactDetails() {
  const { t } = useLang()
  const c = t.contact.info
  return (
    <ul className="contact__list">
      <li>
        <span className="contact__icon bg-coral">
          <Icon name="pin" size={20} />
        </span>
        <div>
          <strong>{c.address}</strong>
          <span>{t.common.address}</span>
        </div>
      </li>
      <li>
        <span className="contact__icon bg-teal">
          <Icon name="phone" size={20} />
        </span>
        <div>
          <strong>{c.phone}</strong>
          <span className="contact__phones">
            {PHONES.map((p) => (
              <a key={p.intl} href={`tel:+${p.intl}`}>
                (+237) {p.display}
              </a>
            ))}
          </span>
        </div>
      </li>
      <li>
        <span className="contact__icon bg-whatsapp">
          <Icon name="whatsapp" size={20} />
        </span>
        <div>
          <strong>{c.whatsapp}</strong>
          <a className="contact__link" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            {c.whatsappLink}
          </a>
        </div>
      </li>
      <li>
        <span className="contact__icon bg-yellow">
          <Icon name="clock" size={20} />
        </span>
        <div>
          <strong>{c.hours}</strong>
          {c.hoursLines.map((l) => (
            <span key={l} className="contact__hours">
              {l}
            </span>
          ))}
        </div>
      </li>
    </ul>
  )
}

export function Founder() {
  const { t } = useLang()
  const f = t.founder
  return (
    <section className="section founder">
      <div className="container">
       <div className="founder__card founder__grid">
        <Doodle name="book" color="coral" className="founder__book" />
        <div className="founder__media reveal">
          <span className="blob blob--yellow" aria-hidden="true" />
          <img src={img('fondatrice')} alt={f.imgAlt} loading="lazy" />
          <Doodle name="star" color="teal" className="founder__star" />
        </div>
        <div className="founder__copy reveal">
          <Eyebrow dot="coral">{f.eyebrow}</Eyebrow>
          <h2 className="title">
            <Rich text={f.title} />
          </h2>
          <blockquote className="founder__quote">
            <svg className="founder__mark" viewBox="0 0 48 40" aria-hidden="true">
              <path
                d="M0 40V24C0 10 7 2 20 0l2 6c-7 2-11 7-11 14h9v20zm26 0V24c0-14 7-22 20-24l2 6c-7 2-11 7-11 14h9v20z"
                fill="currentColor"
              />
            </svg>
            {f.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </blockquote>
          <div className="founder__sign">
            <strong>{f.name}</strong>
            <span>{f.role}</span>
          </div>
        </div>
       </div>
      </div>
    </section>
  )
}
