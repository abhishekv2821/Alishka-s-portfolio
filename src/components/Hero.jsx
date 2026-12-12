import { useState, useEffect } from 'react'
import { Instagram, ArrowRight, Dumbbell, Sparkles, MapPin, Award } from 'lucide-react'

export default function Hero({ isDark }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-pink/10 via-transparent to-rose-300/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-pink/5 via-transparent to-transparent" />

      <div className="absolute top-20 right-10 w-72 h-72 bg-brand-pink/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-pink/10 text-brand-pink text-sm font-medium mb-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <Sparkles className="w-4 h-4" />
            <span>Fitness & Lifestyle Creator</span>
            <span className="w-1 h-1 rounded-full bg-brand-pink" />
            <span>Beastlife India Partner</span>
            <span className="w-1 h-1 rounded-full bg-brand-pink" />
            <span>Guardian.in Ambassador</span>
          </div>

          <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <span className="block">Alishka</span>
            <span className="block gradient-text">Inspiring Wellness</span>
          </h1>

          <p className="text-lg md:text-xl text-brand-gray dark:text-brand-gray max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            19-year-old fitness enthusiast from Prayagraj blending high-intensity training,
            marathon running, and aesthetic fashion into daily motivation for 7.5K+ followers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <a
              href="https://www.instagram.com/thealliishh"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group w-full sm:w-auto"
            >
              <Instagram className="w-5 h-5" />
              Follow on Instagram
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="btn-secondary w-full sm:w-auto"
            >
              Work Together
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-brand-gray dark:text-brand-gray animate-fade-in-up" style={{ animationDelay: '500ms' }}>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-pink" />
              <span>Prayagraj, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Dumbbell className="w-4 h-4 text-brand-pink" />
              <span>FST Training Specialist</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-pink" />
              <span>Marathon Runner</span>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <StatCard value="7.5K+" label="Followers" icon={Instagram} isDark={isDark} />
          <StatCard value="500+" label="Posts" icon={Sparkles} isDark={isDark} />
          <StatCard value="19" label="Age" icon={Award} isDark={isDark} />
          <StatCard value={"5'7\""} label="Height" icon={Dumbbell} isDark={isDark} />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-brand-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

function StatCard({ value, label, icon: Icon, isDark }) {
  return (
    <div className={`relative p-6 rounded-2xl text-center transition-all duration-300 hover:scale-[1.02]
      ${isDark
        ? 'bg-brand-card/50 border border-white/10 hover:border-brand-pink/30'
        : 'bg-white/80 border border-brand-gray/10 shadow-lg hover:shadow-brand-pink/20'}
    `}>
      <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>
      <div className="font-space-grotesk text-2xl md:text-3xl font-bold gradient-text">{value}</div>
      <div className="text-sm text-brand-gray dark:text-brand-gray mt-1">{label}</div>
    </div>
  )
}
