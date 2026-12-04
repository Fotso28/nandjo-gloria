import { useState } from 'react'
import { CtaBand, Gallery, PageHero } from '../components/ui.jsx'
import { useLang, usePageTitle } from '../i18n.jsx'
import { GALLERY } from '../data.js'

const FILTERS = ['all', 'classe', 'recre', 'portraits']

export default function GalleryPage() {
  const { t } = useLang()
  const g = t.gallery
  usePageTitle(g.title)
  const [filter, setFilter] = useState('all')
  const items = filter === 'all' ? GALLERY : GALLERY.filter((it) => it.cat === filter)

  return (
    <>
      <PageHero title={g.hero.title} lead={g.hero.lead} crumb={t.nav.gallery} doodle="heart" />

      <section className="section section--tight-top">
        <div className="container">
          <div className="filters" role="group" aria-label={g.title}>
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'is-active' : ''}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {g.filters[f]}
              </button>
            ))}
          </div>
          <Gallery key={filter} items={items} layout={filter === 'all' ? 'mosaic' : 'uniform'} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
