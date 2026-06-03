import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, BookOpen, Clock, Calendar, Send } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Blog = () => {
  const [filter, setFilter] = useState("All")
  const [activePost, setActivePost] = useState(null)

  const categories = ["All", "Design", "Tech", "Marketing"]

  const blogPosts = [
    {
      id: 1,
      title: "Optimizing Web Performance for Modern Startups",
      category: "Tech",
      date: "May 28, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      summary: "Explore the critical performance indicators that affect conversion rates. Learn how we achieve 99+ Core Web Vitals using React code splits and edge configurations.",
      content: [
        "Website loading speeds are directly linked to customer conversion metrics. A delay of just 1.2 seconds can drop conversions by as much as 20%. For high-growth startups, this represents millions in lost opportunity costs.",
        "In this guide, we break down our proprietary front-end acceleration checklist. From image conversion strategies (WebP/AVIF) to component pre-render protocols, we show you how to audit and accelerate your assets.",
        "Key takeaways include routing splits using React Suspense, utilizing responsive layouts that avoid cumulative layout shifts (CLS), and configuring Vercel routing configurations to cache static data at edge levels.",
        "By enforcing thin scrollbars and reducing unneeded heavy JavaScript scripts, your site will operate seamlessly, even on poor cellular connection levels."
      ]
    },
    {
      id: 2,
      title: "The Minimalist Design Language of Linear and Apple",
      category: "Design",
      date: "May 20, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
      summary: "Understand why minimal aesthetics command premium brands. We dissect the layout grids, dark schemes, and fine microinteractions that make products feel high-end.",
      content: [
        "Modern digital presentation is defined by visual restraint. Minimalist interfaces don't lack content; they organize details in logical structures that give elements breathing room.",
        "We dissect the typography styles of top-tier platforms, focusing on sans-serif fonts (like Inter or Manrope), letter-spacing definitions, and subtle background gradient mesh boundaries.",
        "Hover micro-animations are another crucial factor. Buttons shouldn't snap; they should ease transitions over 150ms. A custom cursor ring that scales over links creates tactile engagement.",
        "Learn how to construct harmony in HSL color coordinates and build dark/light themes that don't wash out key call-to-actions."
      ]
    },
    {
      id: 3,
      title: "Mastering Customer Acquisition Through SEO Content Mapping",
      category: "Marketing",
      date: "May 12, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      summary: "Ditch generic keywords. Create authority maps that focus on high-intent user profiles, structuring keyword clusters that capture search value.",
      content: [
        "Standard keyword stuffing is dead. Modern search indexing engines score platforms based on informational authority and search resolution metrics.",
        "To build search relevance, you must plan keyword networks. A core pillar article should link out to granular sub-topics, establishing deep contextual relevance.",
        "We share our strategy for performing competitive gap audits. Find exactly which terms your competitors bid heavily on, then structure organic content to capture that search share.",
        "Review how conversion copywriting rules apply to technical blogs, turning standard readers into demo inquiries."
      ]
    },
    {
      id: 4,
      title: "Transitioning to Tailwind v4: Speed and Native Setup",
      category: "Tech",
      date: "Apr 29, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
      summary: "A technical overview of the new features in Tailwind CSS v4. Explore CSS-first config structures, native compiling speed improvements, and simplified @theme directives.",
      content: [
        "Tailwind CSS v4 introduces significant build improvements. With a Rust-based compiler engine, compilation speeds are up to 10x faster, facilitating rapid styling iterations.",
        "One major shift is the removal of the JSON config file in favor of standard CSS @theme declarations. Customize colors, fonts, and grid columns directly inside index.css.",
        "We review the new custom dark variant modifiers and show how to combine them with transition utilities for premium dark/light mode toggles.",
        "Learn how to clean up your workspace by removing redundant configuration files and styling assets."
      ]
    }
  ]

  const filteredPosts = filter === "All"
    ? blogPosts
    : blogPosts.filter(post => post.category === filter)

  const handleSubscribe = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const email = formData.get('email')

    const newSub = {
      id: Date.now(),
      email,
      date: new Date().toLocaleDateString()
    }

    const currentSubs = JSON.parse(localStorage.getItem('agency_subscribers') || '[]')
    currentSubs.unshift(newSub)
    localStorage.setItem('agency_subscribers', JSON.stringify(currentSubs))

    toast.success("Thank you! Subscription confirmed. (Check the Admin Panel)")
    e.target.reset()
  }

  return (
    <div className="w-full py-16">
      
      <AnimatePresence mode="wait">
        {!activePost ? (
          // BLOG HUB VIEW
          <motion.div
            key="hub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-16">
              <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Our Blog</span>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                Insights for scaling <br />
                <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                  modern startups.
                </span>
              </h1>
              <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto font-normal font-sans">
                Articles on front-end engineering, SEO content planning, UI/UX aesthetics, and product launch marketing.
              </p>
            </section>

            {/* Category Filter */}
            <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-6xl mx-auto mb-12 flex justify-center items-center gap-3 select-none">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full font-bold transition-all text-xs active:scale-95 cursor-pointer ${
                    filter === cat
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-gray-100 dark:bg-gray-950 text-gray-500 dark:text-gray-400 border border-transparent dark:border-gray-900 hover:bg-gray-200 dark:hover:bg-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </section>

            {/* Featured Post (First post matching filter) */}
            {filteredPosts.length > 0 && (
              <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-6xl mx-auto mb-16">
                <div
                  onClick={() => setActivePost(filteredPosts[0])}
                  className="group relative rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-2 cursor-pointer"
                >
                  <div className="overflow-hidden bg-gray-100 relative min-h-[250px] lg:min-h-full">
                    <img
                      src={filteredPosts[0].image}
                      alt={filteredPosts[0].title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                    />
                    <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Featured — {filteredPosts[0].category}
                    </span>
                  </div>
                  <div className="p-8 sm:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-semibold mb-4">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {filteredPosts[0].date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {filteredPosts[0].readTime}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-4 leading-relaxed font-sans font-normal">
                      {filteredPosts[0].summary}
                    </p>
                    <span className="inline-flex items-center gap-1.5 mt-6 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest group-hover:gap-3 transition-all">
                      Read Full Article <BookOpen className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </section>
            )}

            {/* Other Posts Grid */}
            <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-7xl mx-auto mb-20">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.slice(1).map((post) => (
                  <div
                    key={post.id}
                    onClick={() => setActivePost(post)}
                    className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="overflow-hidden aspect-video bg-gray-100 relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-[10px] text-gray-400 font-semibold mb-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-3 line-clamp-3 leading-relaxed flex-grow font-sans font-normal">
                        {post.summary}
                      </p>
                      <span className="inline-flex items-center gap-1 mt-4 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                        Read Story <BookOpen className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          // DETAILED ARTICLE READER VIEW
          <motion.div
            key="article"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-3xl mx-auto px-4 sm:px-6 py-8"
          >
            {/* Back Button */}
            <button
              onClick={() => setActivePost(null)}
              className="flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-8 hover:underline cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" /> Back to Articles
            </button>

            {/* Meta details */}
            <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-400 font-semibold mb-4">
              <span className="px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 uppercase tracking-wider font-bold">
                {activePost.category}
              </span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {activePost.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {activePost.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {activePost.title}
            </h1>

            {/* Banner Cover Image */}
            <div className="rounded-3xl overflow-hidden my-8 aspect-video bg-gray-100 shadow-lg">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content Paragraphs */}
            <div className="space-y-6 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-sans font-normal">
              {activePost.content.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            {/* Inline Newsletter Block */}
            <div className="mt-16 p-8 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 text-center flex flex-col items-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Subscribe to our technical briefing</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mb-6 leading-relaxed">
                Join 5,000+ developers and marketing strategists. Get weekly audits on front-end speed, core layouts, and design.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full max-w-md">
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  className="flex-grow px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm text-gray-900 dark:text-white outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
                >
                  Join <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default Blog
