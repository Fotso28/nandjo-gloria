import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { CtaBand, Eyebrow, Founder, PageHero, SectionHead } from '../components/ui.jsx'
import { Rich, useLang, usePageTitle } from '../i18n.jsx'
import { img } from '../data.js'

const PILLAR_META = [
  { icon: 'target', color: 'teal' },
  { icon: 'star', color: 'yellow' },
  { icon: 'heart', color: 'coral' },
]
const VALUE_META = [
  { icon: 'shield', color: 'navy' },
  { icon: 'target', color: 'teal' },
  { icon: 'trophy', color: 'coral' },
]
const WHY_META = [
  { icon: 'languages', color: 'blue' },
  { icon: 'users', color: 'teal' },
  { icon: 'sprout', color: 'green' },
  { icon: 'target', color: 'coral' },
  { icon: 'smile', color: 'yellow' },
  { icon: 'heart', color: 'pink' },
]

export default function About() {
  const { t } = useLang()
  const a = t.about
  usePageTitle(a.title)

  return (
    <>
      <PageHero title={a.hero.title} lead={a.hero.lead} image="equipe" imageAlt={a.hero.imgAlt} crumb={t.nav.about} />

      {/* Identité + affiche */}
      <section className="section">
        <Doodle name="book" color="coral" className="deco deco--book-right" />
        <div className="container split">
          <div className="split__copy reveal">
            <Eyebrow dot="coral">{a.story.eyebrow}</Eyebrow>
            <h2 className="title">
              <Rich text={a.story.title} />
            </h2>
            {a.story.paragraphs.map((p) => (
              <p className="lead lead--spaced" key={p}>
                {p}
              </p>
            ))}
          </div>
          <div className="split__media reveal">
            <img className="poster" src={img('affiche')} alt={a.story.bannerAlt} loading="lazy" />
          </div>
        </div>
        <div className="container cards3">
          {a.pillars.map(([title, text], i) => (
            <article className="card reveal" key={title} style={{ '--d': `${i * 80}ms` }}>
              <span className={`card__icon bg-${PILLAR_META[i].color}`}>
                <Icon name={PILLAR_META[i].icon} size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <Founder />

      {/* Devise */}
      <section className="section cycles">
        <Doodle name="star" color="yellow" className="deco deco--sun" />
        <div className="container">
          <SectionHead eyebrow={a.values.eyebrow} title={a.values.title} dot="green" />
          <div className="cards3">
            {a.values.items.map(([title, text], i) => (
              <article className={`value-card value-card--${VALUE_META[i].color} reveal`} key={title} style={{ '--d': `${i * 80}ms` }}>
                <span className={`value-card__icon bg-${VALUE_META[i].color}`}>
                  <Icon name={VALUE_META[i].icon} size={30} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="section">
        <Doodle name="pencil" color="teal" className="deco deco--pencil-left" />
        <div className="container">
          <SectionHead eyebrow={a.why.eyebrow} title={a.why.title} dot="yellow" />
          <div className="cards3 cards3--compact">
            {a.why.items.map(([title, text], i) => (
              <article className="mini-card reveal" key={title} style={{ '--d': `${(i % 3) * 70}ms` }}>
                <span className={`value__icon bg-${WHY_META[i].color}`}>
                  <Icon name={WHY_META[i].icon} size={22} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="section section--cream">
        <Doodle name="heart" color="coral" className="deco deco--heart" />
        <div className="container split split--reverse">
          <div className="split__copy reveal">
            <Eyebrow dot="blue">{a.team.eyebrow}</Eyebrow>
            <h2 className="title">
              <Rich text={a.team.title} />
            </h2>
            <p className="lead">{a.team.text}</p>
          </div>
          <div className="split__media reveal">
            <img className="framed" src={img('groupe-2')} alt={a.team.imgAlt} loading="lazy" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
