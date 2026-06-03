import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { toast } from 'react-hot-toast'
import assets from '../assets/assets'

const Contact = () => {
  const [activeFaq, setActiveFaq] = useState(null)

  const officeLocations = [
    {
      city: "San Francisco",
      address: "100 Pine St, Suite 1250, San Francisco, CA 94111",
      phone: "+1 (415) 555-0190",
      email: "sf@agency.ai"
    },
    {
      city: "London",
      address: "30 St Mary Axe, London EC3A 8EP, United Kingdom",
      phone: "+44 20 7946 0192",
      email: "ldn@agency.ai"
    },
    {
      city: "Tokyo",
      address: "1-chōme-2-1 Nihonbashimuromachi, Chuo City, Tokyo 103-0022",
      phone: "+81 3 5555 0143",
      email: "tyo@agency.ai"
    }
  ]

  const miniFaqs = [
    {
      q: "What is your onboarding timeline for new projects?",
      a: "Once we settle the contract scoping, we can initiate the project design workshops within 5 business days. Design iterations take 1-2 weeks, followed directly by front-end engineering."
    },
    {
      q: "Can you assist with migration from custom legacy setups to React / Vite?",
      a: "Absolutely. We specialize in refactoring older codebases, static HTML folders, or Wordpress portals into modular, fast, and SEO-optimized React + Tailwind CSS architectures."
    },
    {
      q: "What happens after the project goes live?",
      a: "We hand over the full Figma blueprints and Git repository assets. We also offer a complimentary 30-day maintenance SLA period to resolve any immediate production bugs or adjustments."
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')

    const newMessage = {
      id: Date.now(),
      name,
      email,
      message,
      date: new Date().toLocaleString(),
      status: 'unread'
    }

    // Save to localStorage
    const currentMessages = JSON.parse(localStorage.getItem('agency_messages') || '[]')
    currentMessages.unshift(newMessage)
    localStorage.setItem('agency_messages', JSON.stringify(currentMessages))

    toast.success("Thank you! Message submitted successfully. Check /admin to view it.")
    e.target.reset()
  }

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx)
  }

  return (
    <div className="w-full py-16">
      
      {/* Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-16">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Contact Us</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Let's create something <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            extraordinary together.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto font-normal">
          Have an inquiry or project requirements? Fill out the details below, and our engineering division will reach out.
        </p>
      </section>

      {/* Main Form and Info Split */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        {/* Info Box */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Connection hub</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-md">
              Need immediate answers? Send us an email directly, or call our West Coast design office during business hours (9 AM - 5 PM PST).
            </p>
          </div>

          <div className="space-y-6 my-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Direct Email</h4>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">hello@agency.ai</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">San Francisco Office</h4>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">+1 (415) 555-0190</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">HQ Address</h4>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">100 Pine St, San Francisco, CA</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-900">
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">Security & Privacy</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
              We encrypt form transmissions and store logs securely. We never share client specifications or contact data with third-party listing systems.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-8 sm:p-10 rounded-3xl glass-card border border-gray-200 dark:border-gray-800 shadow-xl flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Name</label>
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white outline-none focus:border-indigo-500 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white outline-none focus:border-indigo-500 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Subject</label>
              <input
                required
                type="text"
                name="subject"
                placeholder="Product redesign or strategy consultation"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white outline-none focus:border-indigo-500 transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Message</label>
              <textarea
                required
                name="message"
                rows="6"
                placeholder="Briefly state your requirements or goals..."
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white outline-none focus:border-indigo-500 transition-all text-sm"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 hover:scale-[1.01] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              Submit Project Scoping <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gray-50/50 dark:bg-gray-950/20 border-y border-gray-100 dark:border-gray-900 mb-20">
        <div className="text-center mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Global Offices</span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Our physical locations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {officeLocations.map((loc, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800/80 bg-white dark:bg-gray-950 shadow-sm hover:scale-[1.03] transition-transform duration-300 flex flex-col gap-4 text-center items-center"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{loc.city}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-[220px]">
                {loc.address}
              </p>
              <div className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 mt-2 space-y-1">
                <p>{loc.phone}</p>
                <p>{loc.email}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mini FAQ Section */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Help Center</span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Frequently Asked Queries
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {miniFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-6 text-left flex justify-between items-center font-bold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-900/10 transition-colors text-sm sm:text-base"
              >
                <span className="flex items-center gap-2"><HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" /> {faq.q}</span>
                {activeFaq === idx ? <ChevronUp className="w-5 h-5 text-indigo-500" /> : <ChevronDown className="w-5 h-5 text-indigo-500" />}
              </button>

              <AnimatePresence initial={false}>
                {activeFaq === idx && (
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
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Contact
