import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Competencies from './components/Competencies'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CvView from './components/CvView'

const readHash = () => window.location.hash.replace('#', '')

export default function App() {
  const [hash, setHash] = useState(readHash)

  useEffect(() => {
    const onHash = () => setHash(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const isCv = hash === 'cv'

  // When returning from the CV view (or loading with a section hash), scroll to that section.
  useEffect(() => {
    if (isCv) {
      window.scrollTo(0, 0)
      return
    }
    if (!hash) return
    const el = document.getElementById(hash)
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
  }, [isCv]) // eslint-disable-line react-hooks/exhaustive-deps

  if (isCv) return <CvView />

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Competencies />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
