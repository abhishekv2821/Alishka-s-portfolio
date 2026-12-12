import { Dumbbell, Heart, Zap, Camera, ArrowRight, Play } from 'lucide-react'

const highlights = [
  {
    title: 'FST Gym Training',
    category: 'Workouts & Technique',
    desc: 'Functional Strength Training tutorials, form checks, and progressive overload strategies.',
    icon: Dumbbell,
    badge: 'Popular',
    gradient: 'from-pink-500/20 to-rose-500/20'
  },
  {
    title: 'Marathon Preparation',
    category: 'Endurance & Cardio',
    desc: 'Documenting the daily grind of running, pacing, recovery nutrition, and mindset.',
    icon: Zap,
    badge: 'New Series',
    gradient: 'from-orange-500/20 to-amber-500/20'
  },
  {
    title: 'Fitness Fashion & Styling',
    category: 'Aesthetic Lifestyle',
    desc: 'Gym wear hauls, styling athletic apparel for everyday wear, and brand collaborations.',
    icon: Camera,
    badge: 'Collab Focus',
    gradient: 'from-purple-500/20 to-indigo-500/20'
  }
]

export default function ContentHighlights({ isDark }) {
  return (
    <section id="content" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-pink/10 text-brand-pink mb-4">
            Content Pillars
          </span>
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            What I <span className="gradient-text">Create</span>
          </h2>
          <p className="text-lg text-brand-gray dark:text-brand-gray max-w-2xl mx-auto">
            High-value, engaging content tailored for fitness enthusiasts, lifestyle seekers, and brand partners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`group relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up ${isDark
                ? 'bg-brand-card border border-white/10 hover:border-brand-pink/40'
                : 'bg-white border border-brand-gray/10 shadow-lg hover:shadow-xl'}
              `}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-pink/10 flex items-center justify-center text-brand-pink group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-7 h-7" strokeWidth={2} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-pink/10 text-brand-pink">
                    {item.badge}
                  </span>
                </div>

                <span className="text-xs uppercase tracking-wider font-semibold text-brand-gray dark:text-brand-gray mb-2 block">
                  {item.category}
                </span>

                <h3 className="font-space-grotesk text-2xl font-bold mb-3 group-hover:text-brand-pink transition-colors">
                  {item.title}
                </h3>

                <p className="text-brand-gray dark:text-brand-gray mb-6 leading-relaxed">
                  {item.desc}
                </p>

                <a
                  href="https://www.instagram.com/thealliishh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-pink group-hover:gap-3 transition-all"
                >
                  Explore on Instagram
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
