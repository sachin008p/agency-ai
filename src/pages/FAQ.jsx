import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Search, HelpCircle, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react'

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [openIndex, setOpenIndex] = useState(null)

  const categories = ["All", "General", "Process", "Billing", "Tech"]

  const faqs = [
    {
      category: "General",
      q: "What makes AGENCY.AI different from template agencies?",
      a: "Template agencies copy-paste standard pre-packaged themes and configurations. We craft custom Figma systems and program responsive front-end layouts from scratch using high-speed React. We guarantee Vercel edge loading, Apple-level microinteractions, and custom cursor configurations."
    },
    {
      category: "General",
      q: "Where is your team located?",
      a: "Our core design and engineering divisions operate across San Francisco, London, and Tokyo. We coordinate with clients globally using dedicated Slack channels, Loom reports, and structured Linear task trackers."
    },
    {
      category: "Process",
      q: "Can we review the project progress live?",
      a: "Absolutely. We host the staging builds on custom Vercel preview URLs. Every Git commit automatically builds a new preview link, letting you review design transitions and functional forms in real-time."
    },
    {
      category: "Process",
      q: "What design tools do you use?",
      a: "We design exclusively in Figma. We construct comprehensive style guides, auto-layouts, and component libraries, ensuring design assets can be easily adapted by your internal operators in the future."
    },
    {
      category: "Billing",
      q: "Are there any hidden post-launch fees?",
      a: "None. All prices are stated upfront. Once the final contract installment is cleared, you receive full license ownership of code repositories and Figma files. SLA support contracts after launch are optional."
    },
    {
      category: "Billing",
      q: "Do you offer discounts for early-stage startups?",
      a: "We offer a 20% discount on yearly pre-paid contracts. For early-stage startups that have recently closed an accelerator program (like YC or Techstars), contact our scoping division for customized pricing considerations."
    },
    {
      category: "Tech",
      q: "Do you build on Next.js or React Vite?",
      a: "We support both. For standard landing pages and marketing platforms, we recommend React Vite for lightspeed compile targets. For complex SaaS projects requiring server-side rendering (SSR) and search index crawler optimizations, we deploy Next.js."
    },
    {
      category: "Tech",
      q: "Can you hook up external headless CMS solutions?",
      a: "Yes. We regularly connect headless CMS APIs (like Contentful, Sanity, or Strapi) into React front-ends, permitting your marketing team to edit blog copy and layouts without changing source code files."
    }
  ]

  // Filter logic
  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <div className="w-full py-16">
      
      {/* Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-12">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Help Center</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Frequently asked <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            questions & details.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto font-normal font-sans">
          Search our support database below. If you can't resolve your question, direct it to our technical helpdesk hello@agency.ai.
        </p>
      </section>

      {/* Search Input */}
      <section className="px-4 max-w-xl mx-auto mb-12">
        <div className="relative flex items-center rounded-2xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3.5 shadow-sm focus-within:border-indigo-500 transition-colors">
          <Search className="w-5 h-5 text-gray-400 shrink-0 mr-3" />
          <input
            type="text"
            placeholder="Search questions or keywords..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setOpenIndex(null) // Close accordions on search to avoid alignment jumps
            }}
            className="w-full text-sm bg-transparent outline-none text-gray-900 dark:text-white"
          />
        </div>
      </section>

      {/* Category Tabs */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-6xl mx-auto mb-16 flex flex-wrap justify-center items-center gap-2 select-none">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveCategory(cat)
              setOpenIndex(null)
            }}
            className={`px-5 py-2 rounded-full font-bold transition-all text-xs active:scale-95 cursor-pointer ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-gray-100 dark:bg-gray-950 text-gray-500 dark:text-gray-400 border border-transparent dark:border-gray-900 hover:bg-gray-200 dark:hover:bg-gray-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Accordions List */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-4xl mx-auto">
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-6 text-left flex justify-between items-center font-bold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-900/10 transition-colors text-sm sm:text-base"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" />
                      {faq.q}
                    </span>
                    {openIndex === idx ? (
                      <ChevronUp className="w-5 h-5 text-indigo-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-indigo-500" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="p-6 pt-0 border-t border-gray-100 dark:border-gray-900 text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-sans font-normal">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              // Empty Search State
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-12 text-center rounded-2xl border border-dashed border-gray-300 dark:border-gray-800 flex flex-col items-center gap-4"
              >
                <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-full">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">No questions matching your search</h3>
                <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                  Try typing different keywords, such as 'pricing', 'Figma', or 'Vercel', or reset your category filter tabs.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    </div>
  )
}

export default FAQ
