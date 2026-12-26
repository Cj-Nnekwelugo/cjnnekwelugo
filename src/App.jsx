

import Navbar from './components/Navbar.jsx'
import About from './pages/About.jsx'
import Hero from './pages/Hero.jsx'
import Projects from './pages/Projects.jsx'
import ProjectsTicker from './components/ProjectsTicker.jsx'
import Skills from './pages/Skills.jsx'
import Contact from './pages/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="page-frame relative mx-auto min-h-screen w-[calc(100%-64px)] max-w-[620px] max-[600px]:w-[calc(100%-36px)]">
      
      <Navbar />
      <main>
        <Hero />
        <ProjectsTicker />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
