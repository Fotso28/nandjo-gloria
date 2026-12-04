import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Nursery from './pages/Nursery.jsx'
import Primary from './pages/Primary.jsx'
import Life from './pages/Life.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import Enrol from './pages/Enrol.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { ROUTES } from './data.js'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path={ROUTES.about} element={<About />} />
        <Route path={ROUTES.nursery} element={<Nursery />} />
        <Route path={ROUTES.primary} element={<Primary />} />
        <Route path={ROUTES.life} element={<Life />} />
        <Route path={ROUTES.gallery} element={<GalleryPage />} />
        <Route path={ROUTES.enrol} element={<Enrol />} />
        <Route path={ROUTES.contact} element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
