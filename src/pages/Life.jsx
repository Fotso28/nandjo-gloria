import Doodle from '../components/Doodle.jsx'
import { CheckList, CtaBand, PageHero, SectionHead, SectionHeadLeft } from '../components/ui.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'
import { img } from '../data.js'

const ACTIVITY_IMAGES = ['briques', 'cour-craie', 'football', 'lecon-animaux', 'mini-comptines', 'toboggan']

export default function Life() {
  const { t } = useLang()
  const l = t.life
  usePageTitle(l.title)

  return (
    <>
      <PageHero title={l.hero.title} lead={l.hero.lead} image="recre" imageAlt={l.hero.imgAlt} crumb={t.nav.life} doodle="sun" />

      {/* Activités */}
      <section className="section">
        <Doodle name="pencil" color="coral" className="deco deco--pencil-left" />
        <div className="container">
          <SectionHead eyebrow={l.activities.eyebrow} title={l.activities.title} dot="coral" />
          <div className="life__grid life__grid--3">
            {l.activities.items.map(([title, text], i) => (
              <article className="life-card reveal" key={title} style={{ '--d': `${(i % 3) * 80}ms` }}>
                <img src={img(ACTIVITY_IMAGES[i])} alt="" loading="lazy" />
                <div className="life-card__body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cour */}
      <section className="section section--cream">
        <Doodle name="sun" color="yellow" className="deco deco--sun" />
        <div className="container split">
          <div className="split__media reveal">
            <img className="framed framed--tilt" src={img('ballon')} alt={l.playground.imgAlt} loading="lazy" />
          </div>
          <div className="split__copy reveal">
            <SectionHeadLeft eyebrow={l.playground.eyebrow} title={l.playground.title} />
            <p className="lead lead--spaced">{l.playground.text}</p>
            <CheckList items={l.playground.points} color="green" />
          </div>
        </div>
      </section>

      {/* Classe */}
      <section className="section">
        <Doodle name="book" color="coral" className="deco deco--book-right" />
        <div className="container split split--reverse">
          <div className="split__media reveal">
            <img className="framed" src={img('collage')} alt={l.classroom.imgAlt} loading="lazy" />
          </div>
          <div className="split__copy reveal">
            <SectionHeadLeft eyebrow={l.classroom.eyebrow} title={l.classroom.title} dot="blue" />
            <p className="lead lead--spaced">{l.classroom.text}</p>
            <CheckList items={l.classroom.points} color="blue" />
          </div>
        </div>
      </section>

      {/* Photos réelles */}
      <section className="section section--cream section--tight">
        <div className="container">
          <SectionHead title={l.real} />
          <div className="photo-strip photo-strip--6">
            {['mini-toboggan', 'mini-football', 'mini-briques', 'mini-voiturette', 'mini-craie', 'mini-comptines'].map((src, i) => (
              <img key={src} className="reveal" style={{ '--d': `${i * 60}ms` }} src={img(src)} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
