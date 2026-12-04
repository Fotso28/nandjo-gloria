import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { ContactDetails, ContactForm, PageHero, SectionHead, SectionHeadLeft } from '../components/ui.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'
import { img } from '../data.js'

const STEP_COLORS = ['teal', 'coral', 'green', 'yellow']

export default function Enrol() {
  const { t } = useLang()
  const e = t.enrol
  usePageTitle(e.title)

  return (
    <>
      <PageHero title={e.hero.title} lead={e.hero.lead} image="groupe-1" imageAlt={e.hero.imgAlt} crumb={t.nav.enrol} doodle="pencil" />

      {/* Étapes */}
      <section className="section">
        <Doodle name="star" color="yellow" className="deco deco--sun" />
        <div className="container">
          <SectionHead eyebrow={e.steps.eyebrow} title={e.steps.title} dot="coral" />
          <ol className="timeline timeline--4">
            {e.steps.items.map(([title, text], i) => (
              <li className="timeline__item reveal" key={title} style={{ '--d': `${i * 80}ms` }}>
                <span className={`timeline__n bg-${STEP_COLORS[i]}`}>{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dossier */}
      <section className="section section--cream">
        <Doodle name="heart" color="coral" className="deco deco--heart" />
        <div className="container split">
          <div className="split__copy reveal">
            <SectionHeadLeft eyebrow={e.docs.eyebrow} title={e.docs.title} dot="yellow" />
            <ul className="docs">
              {e.docs.items.map((d) => (
                <li key={d}>
                  <span className="docs__icon">
                    <Icon name="check" size={16} strokeWidth={3} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            <p className="note">{e.docs.note}</p>
          </div>
          <div className="split__media reveal">
            <img className="framed framed--tilt" src={img('affiche-enfants')} alt={e.docs.imgAlt} loading="lazy" />
            <Doodle name="pencil" color="green" className="split__doodle" />
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="section contact" id="preinscription">
        <Doodle name="plane" color="coral" className="deco deco--plane" />
        <div className="container contact__grid">
          <div className="contact__info reveal">
            <SectionHeadLeft eyebrow={t.contact.info.eyebrow} title={t.contact.info.title} dot="coral" />
            <p className="lead">{t.contact.info.text}</p>
            <ContactDetails />
          </div>
          <ContactForm kind="enrol" title={e.form.title} text={e.form.text} />
        </div>
      </section>
    </>
  )
}
