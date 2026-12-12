import { Dumbbell, Heart, Target, Sparkles, MapPin, Award, CheckCircle } from 'lucide-react'

const values = [
  {
    icon: Dumbbell,
    title: 'Authentic Fitness',
    description: 'Real workouts, honest progress, no filters. I share the grind, the gains, and the days in between.'
  },
  {
    icon: Heart,
    title: 'Community First',
    description: 'Every reply, every DM, every story reply matters. This isn\'t an audience—it\'s a family moving together.'
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'From FST training to marathon miles, every piece of content has a purpose: progress over perfection.'
  },
  {
    icon: Sparkles,
    title: 'Aesthetic Function',
    description: 'Fashion that performs. Gym fits that transition to street style without missing a beat.'
  }
]

const journey = [
  { year: '2022', title: 'Started Fitness Journey', desc: 'First steps into structured training and content creation' },
  { year: '2023', title: 'FST Certification', desc: 'Specialized in Functional Strength Training methodology' },
  { year: '2024', title: 'Beastlife Partnership', desc: 'Official brand ambassador for Beastlife India' },
  { year: '2024', title: 'Guardian.in Collab', desc: 'Joined as wellness ambassador for Guardian.in' },
  { year: '2025', title: 'Marathon Debut', desc: 'Completed first full marathon, documenting the journey' }
]

export default function About({ isDark }) {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-pink/10 text-brand-pink mb-4">
              Get to Know Me
            </span>
            <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Fitness Meets <span className="gradient-text">Lifestyle</span>
            </h2>
            <p className="text-lg text-brand-gray dark:text-brand-gray max-w-2xl mx-auto leading-relaxed">
              I\'m Alishka, a 19-year-old creator from Prayagraj proving that age is just a number when it comes to discipline.
              My journey started with a simple goal—get stronger—and evolved into a platform inspiring thousands to embrace
              fitness as a lifestyle, not a chore.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16 items-start">
            <div className="space-y-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] animate-fade-in-up ${isDark
                    ? 'bg-brand-card border border-white/10 hover:border-brand-pink/30'
                    : 'bg-white border border-brand-gray/10 shadow-sm hover:shadow-lg'}
                  `}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink mb-4">
                    <value.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-space-grotesk text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-brand-gray dark:text-brand-gray leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-pink to-rose-300" />
              <div className="space-y-8 pl-12">
                {journey.map((item, index) => (
                  <div
                    key={item.year}
                    className="relative animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="absolute left-[-12px] top-1 w-4 h-4 rounded-full bg-brand-pink border-4 border-brand-dark dark:border-brand-card z-10" />
                    <div className={`p-4 rounded-xl ${isDark ? 'bg-brand-card/50 border border-white/5' : 'bg-white/50 border border-brand-gray/10'}`}>
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="font-space-grotesk text-2xl font-bold gradient-text">{item.year}</span>
                        <span className="font-space-grotesk text-lg font-semibold">{item.title}</span>
                      </div>
                      <p className="text-brand-gray dark:text-brand-gray">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`rounded-3xl p-8 md:p-12 text-center relative overflow-hidden animate-fade-in-up ${isDark
            ? 'bg-gradient-to-br from-brand-card via-brand-card to-brand-dark border border-white/10'
            : 'bg-gradient-to-br from-white via-brand-light to-white border border-brand-gray/10'}
          `}>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-pink/10 to-transparent" />
            <div className="relative z-10">
              <Sparkles className="w-12 h-12 mx-auto text-brand-pink mb-4" strokeWidth={1.5} />
              <h3 className="font-space-grotesk text-2xl md:text-3xl font-bold mb-4">
                Why Brands <span className="gradient-text">Choose Me</span>
              </h3>
              <p className="text-brand-gray dark:text-brand-gray max-w-xl mx-auto mb-8 leading-relaxed">
                I don\'t just post—I build relationships. My audience trusts my recommendations because they\'ve seen the results.
              </p>
              <div className="grid sm:grid-cols-3 gap-6 text-center">
                <TrustSignal
                  icon={CheckCircle}
                  number="94%"
                  label="Authentic Engagement Rate"
                  isDark={isDark}
                />
                <TrustSignal
                  icon={Target}
                  number="3.2x"
                  label="Avg. Save Rate"
                  isDark={isDark}
                />
                <TrustSignal
                  icon={Heart}
                  number="98%"
                  label="Positive Sentiment"
                  isDark={isDark}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustSignal({ icon: Icon, number, label, isDark }) {
  return (
    <div className={`p-4 rounded-2xl ${isDark ? 'bg-brand-dark/50 border border-white/5' : 'bg-white/80 border border-brand-gray/10'}`}>
      <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
        <Icon className="w-5 h-5" />
      </div>
      <div className="font-space-grotesk text-2xl font-bold gradient-text">{number}</div>
      <div className="text-sm text-brand-gray dark:text-brand-gray mt-1">{label}</div>
    </div>
  )
}
