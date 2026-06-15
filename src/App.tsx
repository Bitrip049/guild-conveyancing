import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

import Home from './pages/Home'
import About from './pages/About'
import WhyGuild from './pages/WhyGuild'
import Process from './pages/Process'
import Resources from './pages/Resources'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import Quote from './pages/Quote'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import ServicePage from './pages/services/ServicePage'
import AreaPage from './pages/areas/AreaPage'

import { services } from './data/content'
import { areas } from './data/content'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/why-guild" element={<WhyGuild />} />
        <Route path="/our-process" element={<Process />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-a-quote" element={<Quote />} />
        <Route path="/privacy-policy" element={<Privacy />} />

        {services.map((s) => (
          <Route key={s.slug} path={s.to} element={<ServicePage slug={s.slug} />} />
        ))}
        {areas.map((a) => (
          <Route key={a.slug} path={a.to} element={<AreaPage slug={a.slug} />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
