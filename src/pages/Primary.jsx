import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { CheckList, CtaBand, PageHero, SectionHead, SectionHeadLeft } from '../components/ui.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'
import { img } from '../data.js'

const LEVEL_COLORS = ['coral', 'yellow', 'green', 'teal', 'blue', 'pink']
const SUBJECT_META = [
  { icon: 'book', color: 'coral' },
  { icon: 'languages', color: 'blue' },
  { icon: 'target', color: 'yellow' },
  { icon: 'sprout', color: 'green' },
  { icon: 'pin', color: 'teal' },
  { icon: 'smile', color: 'pink' },
]

export default function Primary() {
  const { t } = useLang()
  const p = t.primary
  usePageTitle(p.title)

  return (
    <>
      <PageHero title={p.hero.title} lead={p.hero.lead} image="classe-apprendre" imageAlt={p.hero.imgAlt} crumb={t.nav.primary} doodle="pencil" />

      {/* Classes */}
      <section className="section">
        <Doodle name="star" color="yellow" className="deco deco--sun" />
        <div className="container">
          <SectionHead eyebrow={p.levels.eyebrow} title={p.levels.title} dot="coral" />
          <ol className="steps-row">
            {p.levels.items.map(([name, alt, text], i) => (
              <li className="step-card reveal" key={name} style={{ '--d': `${i * 60}ms` }}>
                <span className={`step-card__badge bg-${LEVEL_COLORS[i]}`}>{name}</span>
                <span className="step-card__alt">{alt}</span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Matières */}
      <section className="section section--cream">
        <Doodle name="abc" color="teal" className="deco deco--abc" />
        <div className="container">
          <SectionHead eyebrow={p.subjects.eyebrow} title={p.subjects.title} dot="green" />
          <div className="cards3 cards3--compact">
            {p.subjects.items.map(([title, text], i) => (
              <article className="mini-card reveal" key={title} style={{ '--d': `${(i % 3) * 70}ms` }}>
                <span className={`value__icon bg-${SUBJECT_META[i].color}`}>
                  <Icon name={SUBJECT_META[i].icon} size={22} />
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

      {/* Bilinguisme */}
      <section className="section">
        <Doodle name="book" color="coral" className="deco deco--book-right" />
        <div className="container split">
          <div className="split__copy reveal">
            <SectionHeadLeft eyebrow={p.bilingual.eyebrow} title={p.bilingual.title} dot="blue" />
            <p className="lead lead--spaced">{p.bilingual.text}</p>
            <CheckList items={p.bilingual.points} color="blue" />
          </div>
          <div className="split__media reveal">
            <img className="framed" src={img('lecon-animaux')} alt={p.bilingual.imgAlt} loading="lazy" />
          </div>
        </div>
      </section>

      {/* Photos */}
      <section className="section section--cream section--tight">
        <div className="container">
          <SectionHead title={p.photos} />
          <div className="photo-strip">
            {['hero-lecture', 'classe-lecture', 'collage', 'football'].map((src, i) => (
              <img key={src} className="reveal" style={{ '--d': `${i * 70}ms` }} src={img(src)} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
