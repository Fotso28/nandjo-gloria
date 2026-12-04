import { Link } from 'react-router-dom'
import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { CtaBand, Eyebrow, Founder, Gallery, Petals, SectionHead } from '../components/ui.jsx'
import { Rich, useLang, usePageTitle } from '../i18n.jsx'
import { FEATURE_META, GALLERY, img, ROUTES } from '../data.js'

const VALUE_META = [
  { icon: 'shield', color: 'navy' },
  { icon: 'target', color: 'teal' },
  { icon: 'trophy', color: 'coral' },
]

export default function Home() {
  const { t } = useLang()
  const h = t.home
  usePageTitle(h.title)

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <Doodle name="plane" color="coral" className="hero__plane" />
        <Doodle name="star" color="yellow" className="hero__star" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <Eyebrow>{h.hero.eyebrow}</Eyebrow>
            <h1 className="hero__title">
              <span className="c-navy">{h.hero.line1}</span>
              <br />
              <span className="c-teal">{h.hero.line2a}</span>{' '}
              <span className="hero__last">
                <span className="c-coral">{h.hero.line2b}</span>
                <Doodle name="squiggle" color="green" className="hero__squiggle" strokeWidth={4} />
              </span>
            </h1>
            <p className="hero__lead">{h.hero.lead}</p>
            <div className="hero__actions">
              <Link to={ROUTES.about} className="btn btn--teal">
                {t.common.discoverSchool} <Icon name="arrow" size={18} />
              </Link>
              <Link to={ROUTES.enrol} className="btn btn--outline">
                {t.common.enrolChild} <Icon name="calendar" size={18} />
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <Petals className="petals--hero" />
            <Doodle name="book" color="coral" className="hero__book" />
            <div className="hero__photo">
              <img src={img('hero-lecture')} alt={h.hero.imgAlt} />
            </div>
            <div className="badge badge--a">
              <span className="badge__icon bg-blue">
                <Icon name="languages" size={20} />
              </span>
              <span>
                <strong>{h.hero.badgeA[0]}</strong>
                <small>{h.hero.badgeA[1]}</small>
              </span>
            </div>
            <div className="badge badge--b">
              <span className="badge__icon bg-yellow">
                <Icon name="star" size={20} />
              </span>
              <span>
                <strong>{h.hero.badgeB[0]}</strong>
                <small>{h.hero.badgeB[1]}</small>
              </span>
            </div>
          </div>
        </div>
        <svg className="hero__wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 70 C 240 130, 480 10, 760 60 S 1200 130, 1440 50 L1440 160 L0 160 Z" fill="var(--teal-soft)" />
          <path d="M0 100 C 300 150, 560 40, 820 90 S 1240 150, 1440 90 L1440 160 L0 160 Z" fill="#fff" />
        </svg>
      </section>

      {/* ---------- Features ---------- */}
      <section className="features" aria-label={h.hero.eyebrow}>
        <div className="container features__grid">
          {h.features.map(([title, text], i) => (
            <Link to={FEATURE_META[i].to} className="feature reveal" key={title} style={{ '--d': `${i * 60}ms` }}>
              <span className={`feature__icon bg-${FEATURE_META[i].color}`}>
                <Icon name={FEATURE_META[i].icon} size={30} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Intro ---------- */}
      <section className="section about">
        <Doodle name="abc" color="teal" className="deco deco--abc" />
        <div className="container about__grid">
          <div className="about__media reveal">
            <img className="about__main" src={img('equipe')} alt={h.intro.imgA} />
            <img className="about__float" src={img('classe-lecture')} alt={h.intro.imgB} loading="lazy" />
            <span className="blob blob--yellow" aria-hidden="true" />
            <span className="blob blob--teal" aria-hidden="true" />
          </div>
          <div className="about__copy reveal">
            <Eyebrow dot="coral">{h.intro.eyebrow}</Eyebrow>
            <h2 className="title">
              <Rich text={h.intro.title} />
            </h2>
            <p className="lead">{h.intro.text}</p>
            <div className="values">
              {t.about.values.items.map(([title, text], i) => (
                <div className="value" key={title}>
                  <span className={`value__icon bg-${VALUE_META[i].color}`}>
                    <Icon name={VALUE_META[i].icon} size={22} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to={ROUTES.about} className="btn btn--outline btn--mt">
              {h.intro.cta} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Founder />

      {/* ---------- Cycles ---------- */}
      <section className="section cycles">
        <Doodle name="sun" color="yellow" className="deco deco--sun" />
        <Doodle name="pencil" color="coral" className="deco deco--pencil" />
        <div className="container">
          <SectionHead eyebrow={h.cycles.eyebrow} title={h.cycles.title} lead={h.cycles.lead} dot="green" />
          <div className="cycles__grid">
            {h.cycles.items.map((c, i) => {
              const color = i === 0 ? 'coral' : 'teal'
              const to = i === 0 ? ROUTES.nursery : ROUTES.primary
              return (
                <article className={`cycle cycle--${color} reveal`} key={c.tag}>
                  <Link to={to} className="cycle__media" tabIndex={-1} aria-hidden="true">
                    <img src={img(i === 0 ? 'eveil' : 'classe-apprendre')} alt="" loading="lazy" />
                    <span className={`cycle__age bg-${color}`}>{c.age}</span>
                  </Link>
                  <div className="cycle__body">
                    <p className={`cycle__tag c-${color}`}>{c.tag}</p>
                    <h3>{c.title}</h3>
                    <p className="cycle__text">{c.text}</p>
                    <Link to={to} className={`link-arrow c-${color}`}>
                      {t.common.learnMore} <Icon name="arrow" size={18} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Vie scolaire ---------- */}
      <section className="section life">
        <Doodle name="cloud" color="blue" className="deco deco--cloud" />
        <div className="container">
          <SectionHead eyebrow={h.life.eyebrow} title={h.life.title} lead={h.life.lead} dot="yellow" />
          <div className="life__grid">
            {h.life.items.map(([title, text], i) => (
              <article className="life-card reveal" key={title} style={{ '--d': `${i * 80}ms` }}>
                <img src={img(['briques', 'cour-craie', 'football', 'lecon-animaux'][i])} alt="" loading="lazy" />
                <div className="life-card__body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="center-actions reveal">
            <Link to={ROUTES.life} className="btn btn--outline">
              {h.life.cta} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Galerie ---------- */}
      <section className="section gallery">
        <Doodle name="heart" color="pink" className="deco deco--heart" />
        <div className="container">
          <SectionHead eyebrow={h.gallery.eyebrow} title={h.gallery.title} dot="blue" />
          <div className="reveal">
            <Gallery items={GALLERY.slice(0, 8)} layout="teaser" />
          </div>
          <div className="center-actions reveal">
            <Link to={ROUTES.gallery} className="btn btn--teal">
              {h.gallery.cta} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
