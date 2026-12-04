import { Link } from 'react-router-dom'
import Icon from '../Icons.jsx'
import Doodle from '../components/Doodle.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'
import { ROUTES } from '../data.js'

export default function NotFound() {
  const { t } = useLang()
  usePageTitle(t.notFound.title)
  return (
    <section className="section notfound">
      <div className="container notfound__inner">
        <Doodle name="plane" color="coral" className="notfound__plane" />
        <p className="notfound__code">404</p>
        <h1 className="title">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <Link to={ROUTES.home} className="btn btn--teal btn--mt">
          {t.notFound.back} <Icon name="arrow" size={18} />
        </Link>
      </div>
    </section>
  )
}
