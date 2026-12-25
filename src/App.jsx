

import Navbar from './components/Navbar.jsx'
import About from './pages/About.jsx'
import Hero from './pages/Hero.jsx'

function App() {
  return (
    <div className="mx-auto min-h-screen w-[calc(100%-64px)] max-w-[1040px] max-[600px]:w-[calc(100%-36px)]">
      <Navbar />
      <main>
        <Hero />
        <About />
      </main>
    </div>
  )
}

export default App
