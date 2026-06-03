import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Star, ChevronLeft, ChevronRight, Quote, Plus } from 'lucide-react'
import { company_logos } from '../assets/assets'

const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0)

  const keyReviews = [
    {
      quote: "AGENCY.AI delivered our Web app redesign ahead of schedule and with absolute pixel perfection. Our page speeds shot from 60 to 98 on Mobile, and conversion metrics rose 34%. An exceptional design partner.",
      author: "Catherine Dubois",
      role: "VP of Product, CloudScale",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "The interactive components and custom GSAP animations wow every prospective investor we demo to. They didn't just build a website; they structured our core product marketing system.",
      author: "Kenji Sato",
      role: "Founder, Neutrinum AI",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "From initial design workshops in Figma to deployment on Vercel, the communication was seamless. They are the benchmark for how modern agencies should operate.",
      author: "Lina Wertmüller",
      role: "Operations Lead, ModuForm",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
    }
  ]

  const reviewGrid = [
    {
      name: "Danny Miller",
      title: "Marketing Director, HealthQ",
      text: "The SEO strategy and copywriting they delivered rank us in the top 3 for all our target keywords. Highly professional content operators.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Sarah Lin",
      title: "Design Partner, VentureStudio",
      text: "Absolutely stunning layouts and microinteractions. They understood our minimalist guidelines instantly and executed them flawlessly.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Austin Vance",
      title: "Tech Lead, BlockPay",
      text: "The React code is clean, typed, modular, and extremely fast. Integrating their front-end package into our API took less than a day.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Ingrid Hoffman",
      title: "Growth VP, LearnLoop",
      text: "Our social media channels grew by 80k followers in 3 months. Their content calendars and post threads are premium, highly engaging.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Rajesh Patel",
      title: "Product Manager, ApexCRM",
      text: "Outstanding responsive design. Our dashboard looks just as premium on an iPhone as it does on a 32-inch studio monitor.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Zoe Kaufmann",
      title: "Founder, BloomFlora",
      text: "Their Web3Forms contact integration works perfectly, and the mock dashboard they built helps us review message inputs without hassle.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=100"
    }
  ]

  const nextReview = () => {
    setActiveIdx((prev) => (prev + 1) % keyReviews.length)
  }

  const prevReview = () => {
    setActiveIdx((prev) => (prev - 1 + keyReviews.length) % keyReviews.length)
  }

  return (
    <div className="w-full py-16 overflow-hidden">
      
      {/* CSS Animation style block for infinite scroll */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker-scroll 25s linear infinite;
        }
      `}} />

      {/* Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-16">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Client Reviews</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          What our partners say <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            about working with us.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto font-normal">
          We treat every project as a defining asset. Here is how startup founders and tech leaders review our work.
        </p>
      </section>

      {/* Infinite Logo Scroll Ticker */}
      <section className="py-8 bg-gray-50/50 dark:bg-[#060b16]/30 border-y border-gray-100 dark:border-gray-900 mb-20 relative select-none">
        <div className="ticker-track">
          {/* Loop logos twice for infinite effect */}
          {[...company_logos, ...company_logos, ...company_logos].map((logo, idx) => (
            <div key={idx} className="mx-12 flex items-center justify-center shrink-0">
              <img
                src={logo}
                alt="Partner Brand Logo"
                className="h-6 sm:h-7 opacity-40 hover:opacity-100 dark:opacity-35 dark:hover:opacity-100 transition-opacity duration-300 filter dark:invert"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Large Slider Review */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto mb-24">
        <div className="relative p-8 sm:p-14 rounded-3xl glass-card border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
          {/* Quote icon watermark */}
          <Quote className="absolute right-8 bottom-6 w-36 h-36 text-indigo-500/5 dark:text-indigo-400/3 pointer-events-none -z-10" />
          
          <div className="relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left gap-6">
            <div className="flex gap-1 text-yellow-400">
              {[...Array(keyReviews[activeIdx].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-lg sm:text-2xl font-medium italic text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                "{keyReviews[activeIdx].quote}"
              </motion.p>
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6 border-t border-gray-100 dark:border-gray-900 pt-6">
              <div className="flex items-center gap-4">
                <img
                  src={keyReviews[activeIdx].avatar}
                  alt={keyReviews[activeIdx].author}
                  className="w-14 h-14 rounded-full object-cover border border-indigo-200 dark:border-indigo-900"
                />
                <div>
                  <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                    {keyReviews[activeIdx].author}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mt-0.5">
                    {keyReviews[activeIdx].role}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={prevReview}
                  className="p-3 border border-gray-200 dark:border-gray-800 rounded-full hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-90 cursor-pointer text-gray-600 dark:text-gray-400"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-3 border border-gray-200 dark:border-gray-800 rounded-full hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-90 cursor-pointer text-gray-600 dark:text-gray-400"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of reviews */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Direct Feedback</span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Praise from product and marketing divisions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewGrid.map((review, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800/80 bg-white dark:bg-gray-950 flex flex-col justify-between shadow-sm hover:scale-[1.02] transition-transform duration-300"
            >
              <div>
                <div className="flex gap-0.5 text-yellow-400 mb-4">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 font-normal">
                  "{review.text}"
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-gray-50 dark:border-gray-900 pt-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-indigo-100 dark:border-indigo-950"
                />
                <div>
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white">{review.name}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{review.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Testimonials
