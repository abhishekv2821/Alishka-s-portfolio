import { useState, useEffect } from 'react'
import { Instagram, Mail, MapPin, Menu, X, Sun, Moon, Dumbbell } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#content', label: 'Content' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#brands', label: 'Brands' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar({ isDark, onToggleTheme, scrollY }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setScrolled(scrollY > 20)
  }, [scrollY])

  const handleLinkClick = () => setIsMobileMenuOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? (isDark
              ? 'bg-brand-dark/95 backdrop-blur-md border-b border-white/5 shadow-lg'
              : 'bg-white/95 backdrop-blur-md border-b border-brand-gray/10 shadow-lg')
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#hero" className="flex items-center gap-2 text-xl md:text-2xl font-bold" aria-label="Alishka Home">
            <Dumbbell className="w-7 h-7 text-brand-pink" />
            <span className="font-space-grotesk tracking-tight gradient-text">Alishka</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:text-brand-pick relative
                  after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-brand-pink after:transition-all after:duration-300
                  hover:after:w-full
                  dark:text-brand-light dark:hover:text-brand-pink"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full transition-colors hover:bg-brand-gray/10 dark:hover:bg-white/10"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full transition-colors hover:bg-brand-gray/10 dark:hover:bg-white/10"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg transition-colors hover:bg-brand-gray/10 dark:hover:bg-white/10"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-brand-gray/10 dark:border-white/10 animate-fade-in-up">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-4 py-2 text-base font-medium rounded-lg transition-colors
                    dark:text-brand-light dark:hover:bg-white/5
                    hover:text-brand-pink hover:bg-brand-pink/10"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center justify-center gap-4 pt-2">
                <a
                  href="https://www.instagram.com/thealliishh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full transition-colors hover:bg-brand-pink/10 hover:text-brand-pink"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="mailto:alishka@collabs.com"
                  className="p-2 rounded-full transition-colors hover:bg-brand-pink/10 hover:text-brand-pink"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
