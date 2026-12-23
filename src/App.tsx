import { useState } from 'react'
import Catalog from './components/Catalog.tsx'
import Farms from './components/Farms.tsx'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import News from './components/News.tsx'
import Season from './components/Season.tsx'
import Visit from './components/Visit.tsx'

export default function App() {
  const [paused, setPaused] = useState(false)

  return (
    <div className={paused ? 'paused' : undefined}>
      <a className="skip" href="#main">К содержанию</a>
      <Header />
      <main id="main">
        <Hero paused={paused} onToggle={() => setPaused(!paused)} />
        <Catalog />
        <News />
        <Season />
        <Farms />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}
