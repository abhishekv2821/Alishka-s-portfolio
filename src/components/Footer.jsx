import { Instagram, Dumbbell, Heart, Sparkles } from 'lucide-react'

export default function Footer({ isDark }) {
  return (
    <footer className={`border-t py-12 ${
      isDark ? 'bg-brand-dark border-white/10 text-brand-light' : 'bg-white border-brand-gray/10 text-brand-dark'
    }`}>
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-6 h-6 text-brand-pink" />
            <span className="font-space-grotesk text-xl font-bold gradient-text">Alishka</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="text-brand-gray hover:text-brand-pink transition-colors">About</a>
            <a href="#content" className="text-brand-gray hover:text-brand-pink transition-colors">Content</a>
            <a href="#gallery" className="text-brand-gray hover:text-brand-pink transition-colors">Gallery</a>
            <a href="#brands" className="text-brand-gray hover:text-brand-pink transition-colors">Brands</a>
            <a href="#contact" className="text-brand-gray hover:text-brand-pink transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/thealliishh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-brand-pink/10 text-brand-pink hover:bg-brand-pink hover:text-white transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-brand-gray/10 dark:border-white/5 text-xs text-brand-gray">
          <p>© {new Date().getFullYear()} Alishka (@thealliishh). All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with passion for fitness & lifestyle creators. 🤖 Generated with <a href="https://claude.com/claude-code" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-pink">Claude Code</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
