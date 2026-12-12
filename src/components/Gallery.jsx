import { useState } from 'react'
import { Instagram, Play, Heart, MessageSquare, ExternalLink } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    type: 'Reel',
    title: 'Marathon Training Run',
    likes: '1.2K',
    comments: '84',
    url: 'https://www.instagram.com/reel/DejuxT4sydt',
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80',
    category: 'Endurance'
  },
  {
    id: 2,
    type: 'Post',
    title: 'FST Gym Session & Form',
    likes: '950',
    comments: '62',
    url: 'https://www.instagram.com/thealliishh',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    category: 'Training'
  },
  {
    id: 3,
    type: 'Reel',
    title: 'Beastlife Gear & Fit Check',
    likes: '1.8K',
    comments: '112',
    url: 'https://www.instagram.com/thealliishh',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    category: 'Partnership'
  },
  {
    id: 4,
    type: 'Post',
    title: 'Morning Fuel & Nutrition',
    likes: '820',
    comments: '45',
    url: 'https://www.instagram.com/thealliishh',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    category: 'Lifestyle'
  },
  {
    id: 5,
    type: 'Reel',
    title: 'Core & Mobility Routine',
    likes: '1.4K',
    comments: '90',
    url: 'https://www.instagram.com/thealliishh',
    image: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=800&q=80',
    category: 'Training'
  },
  {
    id: 6,
    type: 'Post',
    title: 'Recovery & Mindset',
    likes: '1.1K',
    comments: '73',
    url: 'https://www.instagram.com/thealliishh',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    category: 'Lifestyle'
  }
]

const categories = ['All', 'Training', 'Endurance', 'Partnership', 'Lifestyle']

export default function Gallery({ isDark }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory)

  return (
    <section id="gallery" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-pink/10 text-brand-pink mb-4">
            Visual Feed
          </span>
          <h2 className="font-space-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Featured <span className="gradient-text">Moments</span>
          </h2>
          <p className="text-lg text-brand-gray dark:text-brand-gray max-w-2xl mx-auto mb-8">
            A glimpse into my daily training, brand collaborations, and lifestyle content on Instagram.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${activeCategory === cat
                    ? 'bg-brand-pink text-white shadow-lg shadow-brand-pink/30'
                    : isDark
                      ? 'bg-brand-card text-brand-light hover:bg-brand-card/80 border border-white/10'
                      : 'bg-white text-brand-dark hover:bg-brand-light border border-brand-gray/20'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 animate-fade-in-up ${
                isDark ? 'bg-brand-card border border-white/10' : 'bg-white border border-brand-gray/10'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center gap-2 text-white mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-pink text-white">
                      {item.type}
                    </span>
                    <span className="text-xs text-gray-300">{item.category}</span>
                  </div>
                  <h3 className="font-space-grotesk text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-300">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4 text-brand-pink fill-brand-pink" />
                      <span>{item.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{item.comments}</span>
                    </div>
                    <div className="ml-auto">
                      <ExternalLink className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/thealliishh"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Instagram className="w-5 h-5" />
            View More on Instagram (@thealliishh)
          </a>
        </div>
      </div>
    </section>
  )
}
