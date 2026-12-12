import { ShieldCheck, Dumbbell, Sparkles, CheckCircle, ExternalLink } from 'lucide-react'

const partners = [
  {
    name: 'Beastlife India',
    handle: '@beastlife.india',
    role: 'Official Athlete & Ambassador',
    tag: 'BEASTALLIISHH',
    desc: 'High-performance activewear designed for extreme training and heavy lifting sessions.',
    icon: Dumbbell,
    url: 'https://www.instagram.com/beastlife.india'
  },
  {
    name: 'Guardian.in',
    handle: 'guardian.in',
    role: 'Wellness & Nutrition Partner',
    tag: 'GUARDIAN_ALLIISHH',
    desc: 'Premium supplements, health nutrition, and clean recovery solutions supporting peak performance.',
    icon: ShieldCheck,
    url: 'https://guardian.in'
  }
]

const services = [
  {
    title: 'Sponsored Feed Posts & Reels',
    desc: 'High-production visual content featuring your product integrated seamlessly into daily training or lifestyle routines.'
  },
  {
    title: 'Brand Ambassadorship',
    desc: 'Long-term strategic partnership, regular brand mentions, dedicated discounts, and event attendance.'
  },
  {
    title: 'Story Takeovers & Link Drops',
    desc: 'Interactive, real-time engagement showing your products in action with direct swipe-up tracking.'
  },
  {
    title: 'Fitness Gear Styling',
    desc: 'Curated lookbooks, unboxing reviews, and performance fit trials emphasizing comfort and aesthetic appeal.'
  }
]

export default function Brands({ isDark }) {
  return (
    <section id="brands" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-pink/10 text-brand-pink mb-4">
            Collaborations
          </span>
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Trusted by <span className="gradient-text">Top Brands</span>
          </h2>
          <p className="text-lg text-brand-gray dark:text-brand-gray max-w-2xl mx-auto">
            Proud to partner with industry-leading brands that align with my commitment to authentic fitness and wellness.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className={`p-8 rounded-3xl relative overflow-hidden transition-all duration-300 hover:scale-[1.02] animate-fade-in-up ${
                isDark ? 'bg-brand-card border border-white/10' : 'bg-white border border-brand-gray/10 shadow-lg'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
                  <partner.icon className="w-7 h-7" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-space-grotesk text-2xl font-bold">{partner.name}</h3>
                  <p className="text-sm text-brand-pink font-semibold">{partner.role}</p>
                </div>
              </div>

              <p className="text-brand-gray dark:text-brand-gray mb-6 leading-relaxed">
                {partner.desc}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-brand-gray/10 dark:border-white/10">
                <span className="text-xs font-mono bg-brand-pink/10 text-brand-pink px-3 py-1 rounded-full font-bold">
                  Code: {partner.tag}
                </span>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold flex items-center gap-1 hover:text-brand-pink transition-colors"
                >
                  Visit Brand
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className={`p-8 md:p-12 rounded-3xl max-w-5xl mx-auto ${
          isDark ? 'bg-brand-card/50 border border-white/5' : 'bg-white/80 border border-brand-gray/10 shadow-sm'
        }`}>
          <div className="text-center mb-10">
            <h3 className="font-space-grotesk text-2xl md:text-3xl font-bold mb-2">
              Partnership <span className="gradient-text">Offerings</span>
            </h3>
            <p className="text-brand-gray dark:text-brand-gray text-sm">
              Customized campaign packages designed to maximize brand reach and high-intent conversions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div key={service.title} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-space-grotesk font-bold text-lg mb-1">{service.title}</h4>
                  <p className="text-sm text-brand-gray dark:text-brand-gray leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
