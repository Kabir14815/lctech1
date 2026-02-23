import { useState } from 'react'
import './App.css'
import SEO from './components/SEO'
import Nav from './components/Nav'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Projects from './components/Projects'
import VideoEdits from './components/VideoEdits'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <SEO />
      <ScrollProgress />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Projects />
        <VideoEdits />
        <Stats />
        <Team />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
