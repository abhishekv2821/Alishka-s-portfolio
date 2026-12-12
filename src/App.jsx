import { useState, useEffect } from 'react'
import {
  Instagram, Mail, MapPin, Dumbbell, Sparkles,
  Award, Target, Users, Heart, ArrowRight,
  Camera, Music, ShoppingBag, Link2,
  ChevronDown, Menu, X, Sun, Moon
} from 'lucide-react'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Gallery from './components/Gallery'
import Brands from './components/Brands'
import ContentHighlights from './components/ContentHighlights'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

function App() {
  const [isDark, setIsDark] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [isDark])

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'dark bg-brand-dark text-brand-light' : ''}`}>
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        scrollY={scrollY}
      />

      <main>
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <Stats isDark={isDark} />
        <ContentHighlights isDark={isDark} />
        <Gallery isDark={isDark} />
        <Brands isDark={isDark} />
        <Contact isDark={isDark} />
      </main>

      <Footer isDark={isDark} />

      <a
        href="#hero"
        className={`fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-lg transition-all duration-300 opacity-0 invisible hover:scale-110 focus:opacity-100 focus:visible
          ${isDark
            ? 'bg-brand-card text-brand-light border border-white/10'
            : 'bg-white text-brand-dark shadow-brand-pink/20'}
          ${scrollY > 400 ? 'opacity-100 visible' : ''}`}
        aria-label="Back to top"
      >
        <ChevronDown className="w-5 h-5 rotate-180" strokeWidth={2.5} />
      </a>
    </div>
  )
}

export default App
