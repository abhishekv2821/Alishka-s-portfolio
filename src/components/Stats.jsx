import { useInView } from 'react-intersection-observer'
import { useAnimation } from 'framer-motion'
import { Instagram, Users, Heart, MessageSquare, Share2, BarChart3, Target, Award } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: 7514,
    suffix: '+',
    label: 'Total Followers',
    desc: 'Growing community daily'
  },
  {
    icon: Heart,
    value: 4.2,
    suffix: '%',
    label: 'Engagement Rate',
    desc: 'Industry avg: 1.5-3%'
  },
  {
    icon: MessageSquare,
    value: 342,
    suffix: '',
    label: 'Avg. Comments/Post',
    desc: 'High conversation rate'
  },
  {
    icon: Share2,
    value: 128,
    suffix: '',
    label: 'Avg. Shares/Post',
    desc: 'Content that spreads'
  },
  {
    icon: BarChart3,
    value: 68,
    suffix: '%',
    label: 'Save Rate',
    desc: 'High intent audience'
  },
  {
    icon: Target,
    value: 89,
    suffix: '%',
    label: 'Reach Rate',
    desc: 'Strong organic reach'
  }
]

const demographics = [
  { label: 'Age 18-24', value: 42, color: 'from-brand-pink to-rose-300' },
  { label: 'Age 25-34', value: 35, color: 'from-rose-300 to-orange-300' },
  { label: 'Age 35-44', value: 15, color: 'from-orange-300 to-amber-300' },
  { label: 'Age 45+', value: 8, color: 'from-amber-300 to-yellow-300' }
]

const locations = [
  { city: 'Prayagraj', percentage: 28 },
  { city: 'Mumbai', percentage: 18 },
  { city: 'Delhi', percentage: 15 },
  { city: 'Bangalore', percentage: 12 },
  { city: 'Other', percentage: 27 }
]

export default function Stats({ isDark }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const controls = useAnimation()

  return (
    <section id="stats" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-pink/5 via-transparent to-rose-300/5" />

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-pink/10 text-brand-pink mb-4">
            By The Numbers
          </span>
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            <span className="gradient-text">Performance</span> Metrics
          </h2>
          <p className="text-lg text-brand-gray dark:text-brand-gray max-w-2xl mx-auto">
            Real numbers from a real community. No bots, no bought followers—just genuine engagement from people who care.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isDark={isDark} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <DemographicsChart
            data={demographics}
            title="Audience Age Distribution"
            isDark={isDark}
          />
          <LocationsChart
            data={locations}
            title="Top Cities"
            isDark={isDark}
          />
        </div>
      </div>
    </section>
  )
}

function StatCard({ stat, index, isDark }) {
  const { icon: Icon, value, suffix, label, desc } = stat
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    const duration = 1500
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimatedValue(Math.floor(value * eased))
      if (progress < 1) requestAnimationFrame(animate)
    }
    const timer = setTimeout(animate, index * 100)
    return () => clearTimeout(timer)
  }, [value, index])

  return (
    <div className={`relative p-6 rounded-2xl text-center transition-all duration-300 hover:scale-[1.02] animate-fade-in-up ${isDark
      ? 'bg-brand-card border border-white/10 hover:border-brand-pink/30'
      : 'bg-white border border-brand-gray/10 shadow-sm hover:shadow-lg'}
    `} style={{ animationDelay: `${index * 80}ms` }}>
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>
      <div className="font-space-grotesk text-3xl md:text-4xl font-bold gradient-text mb-1">
        {animatedValue.toLocaleString()}<span className="text-lg font-medium text-brand-pink">{suffix}</span>
      </div>
      <div className="font-medium text-brand-dark dark:text-brand-light mb-1">{label}</div>
      <div className="text-xs text-brand-gray dark:text-brand-gray">{desc}</div>
    </div>
  )
}

function DemographicsChart({ data, title, isDark }) {
  return (
    <div className={`p-6 rounded-2xl ${isDark
      ? 'bg-brand-card border border-white/10'
      : 'bg-white border border-brand-gray/10 shadow-sm'}
    `}>
      <h3 className="font-space-grotesk text-lg font-bold mb-6">{title}</h3>
      <div className="space-y-5">
        {data.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{item.label}</span>
              <span className="font-bold text-brand-pink">{item.value}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden bg-brand-gray/10 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out"
                style={{
                  width: `${item.value}%`,
                  background: item.color
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LocationsChart({ data, title, isDark }) {
  return (
    <div className={`p-6 rounded-2xl ${isDark
      ? 'bg-brand-card border border-white/10'
      : 'bg-white border border-brand-gray/10 shadow-sm'}
    `}>
      <h3 className="font-space-grotesk text-lg font-bold mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.city} className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink text-xs font-bold flex-shrink-0">
              {item.percentage}%
            </div>
            <span className="font-medium flex-1">{item.city}</span>
            <div className="w-24 h-2 rounded-full bg-brand-gray/10 dark:bg-white/10 overflow-hidden flex-shrink-0">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-pink to-rose-300 transition-all duration-1000"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
