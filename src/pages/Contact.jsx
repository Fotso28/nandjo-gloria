import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { ContactDetails, ContactForm, PageHero, SectionHeadLeft } from '../components/ui.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  usePageTitle(c.title)

  return (
    <>
      <PageHero title={c.hero.title} lead={c.hero.lead} image="parents" imageAlt={c.hero.imgAlt} crumb={t.nav.contact} doodle="heart" />

      <section className="section contact">
        <Doodle name="plane" color="coral" className="deco deco--plane" />
        <div className="container contact__grid">
          <div className="contact__info reveal">
            <SectionHeadLeft eyebrow={c.info.eyebrow} title={c.info.title} dot="coral" />
            <p className="lead">{c.info.text}</p>
            <ContactDetails />
            <div className="landmark">
              <Icon name="pin" size={22} />
              <div>
                <strong>{c.info.landmark}</strong>
                <span>{c.info.landmarkText}</span>
              </div>
            </div>
          </div>
          <ContactForm kind="info" title={c.form.title} />
        </div>
      </section>
    </>
  )
}
