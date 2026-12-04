import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { CtaBand, PageHero, SectionHead, SectionHeadLeft } from '../components/ui.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'
import { img } from '../data.js'

const LEVEL_COLORS = ['coral', 'yellow', 'green']
const DOMAIN_META = [
  { icon: 'book', color: 'coral' },
  { icon: 'languages', color: 'blue' },
  { icon: 'star', color: 'yellow' },
  { icon: 'sprout', color: 'green' },
  { icon: 'smile', color: 'teal' },
  { icon: 'heart', color: 'pink' },
]

export default function Nursery() {
  const { t } = useLang()
  const n = t.nursery
  usePageTitle(n.title)

  return (
    <>
      <PageHero title={n.hero.title} lead={n.hero.lead} image="eveil" imageAlt={n.hero.imgAlt} crumb={t.nav.nursery} doodle="star" />

      {/* Classes */}
      <section className="section">
        <Doodle name="abc" color="coral" className="deco deco--abc" />
        <div className="container">
          <SectionHead eyebrow={n.levels.eyebrow} title={n.levels.title} dot="coral" />
          <div className="cards3">
            {n.levels.items.map((l, i) => (
              <article className={`level-card level-card--${LEVEL_COLORS[i]} reveal`} key={l.name} style={{ '--d': `${i * 80}ms` }}>
                <span className={`level-card__age bg-${LEVEL_COLORS[i]}`}>{l.age}</span>
                <h3>{l.name}</h3>
                <p>{l.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Domaines */}
      <section className="section section--cream">
        <Doodle name="sun" color="yellow" className="deco deco--sun" />
        <div className="container split">
          <div className="split__media reveal">
            <img className="framed framed--tilt" src={img('affiche-enfants')} alt={t.enrol.docs.imgAlt} loading="lazy" />
            <Doodle name="book" color="coral" className="split__doodle" />
          </div>
          <div className="split__copy reveal">
            <SectionHeadLeft eyebrow={n.domains.eyebrow} title={n.domains.title} />
            <div className="grid2">
              {n.domains.items.map(([title, text], i) => (
                <div className="mini-card mini-card--flat" key={title}>
                  <span className={`value__icon bg-${DOMAIN_META[i].color}`}>
                    <Icon name={DOMAIN_META[i].icon} size={22} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journée */}
      <section className="section">
        <Doodle name="cloud" color="blue" className="deco deco--cloud" />
        <div className="container">
          <SectionHead eyebrow={n.day.eyebrow} title={n.day.title} dot="yellow" />
          <ol className="timeline">
            {n.day.items.map(([title, text], i) => (
              <li className="timeline__item reveal" key={title} style={{ '--d': `${i * 70}ms` }}>
                <span className="timeline__n">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Photos */}
      <section className="section section--cream section--tight">
        <div className="container">
          <SectionHead title={n.photos} />
          <div className="photo-strip">
            {['cours-lecture', 'mini-briques', 'mini-comptines', 'toboggan'].map((p, i) => (
              <img key={p} className="reveal" style={{ '--d': `${i * 70}ms` }} src={img(p)} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
