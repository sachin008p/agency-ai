import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Star, ArrowLeft, Send, Users, Code, Award, CheckCircle2, ChevronRight } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { company_logos } from '../assets/assets'
import assets from '../assets/assets'

// Simple Counter component for statistics
const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const endNum = parseInt(end.replace(/\D/g, ''))
    if (start === endNum) return

    const totalMiliseconds = duration * 1000
    const incrementTime = Math.max(Math.floor(totalMiliseconds / endNum), 15)
    
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= endNum) {
        clearInterval(timer)
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [end, duration])

  return <span>{count}{end.replace(/\d/g, '')}</span>
}

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const features = [
    {
      title: "AI-Powered Strategy",
      description: "Harness modern machine learning algorithms to drive market intelligence and business planning.",
      icon: <Users className="w-6 h-6 text-indigo-500" />
    },
    {
      title: "Optimized Performance",
      description: "Stripe-level speed and Vercel-like performance optimizations built standard in every asset.",
      icon: <Code className="w-6 h-6 text-cyan-500" />
    },
    {
      title: "Award-Winning Quality",
      description: "Crafted with pristine aesthetic designs inspired by Linear and Apple, bringing absolute precision.",
      icon: <Award className="w-6 h-6 text-purple-500" />
    }
  ]

  const stats = [
    { value: "150+", label: "Projects Completed" },
    { value: "99%", label: "Client Satisfaction" },
    { value: "15+", label: "Design Awards" },
    { value: "40+", label: "Expert Creators" }
  ]

  const services = [
    {
      title: "Digital Advertising",
      description: "We turn bold ideas into high-converting paid search and social campaigns that scale rapidly.",
      icon: assets.ads_icon
    },
    {
      title: "Content Marketing",
      description: "Authoritative copy and content plans that place your startup directly in front of buyers.",
      icon: assets.marketing_icon
    },
    {
      title: "Social Growth",
      description: "Build robust community networks, viral loops, and modern branding on major social channels.",
      icon: assets.social_icon
    }
  ]

  const works = [
    {
      title: "Mobile App Marketing",
      category: "Branding",
      image: assets.work_mobile_app
    },
    {
      title: "Dashboard Management UI",
      category: "SaaS Product",
      image: assets.work_dashboard_management
    },
    {
      title: "Fitness App Launch",
      category: "Campaign",
      image: assets.work_fitness_app
    }
  ]

  const testimonials = [
    {
      quote: "Working with this agency has completely revitalized our product interface and digital pipeline. The premium animations and seamless speed increased our sign-up rate by 45%.",
      author: "Sarah Jenkins",
      role: "VP of Product, SaaSify",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "The strategic advice and custom Tailwind + Framer design exceeded our high standards. If you want Apple-level aesthetics and Tesla-level delivery, this is the company to trust.",
      author: "Marcus Vance",
      role: "Co-Founder, Electra",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "An absolute dream team. Their ability to transition complex data architectures into beautiful, human-friendly dashboards is unmatched. Outstanding modern execution.",
      author: "Elena Rostova",
      role: "CTO, FinTech Lab",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
    }
  ]

  const handleTestimonialNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const handleTestimonialPrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleContactSubmit = (e) => {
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

    // Save to localStorage for Admin panel
    const existingMessages = JSON.parse(localStorage.getItem('agency_messages') || '[]')
    existingMessages.unshift(newMessage)
    localStorage.setItem('agency_messages', JSON.stringify(existingMessages))

    toast.success("Thank you! Your message has been recorded and will show in the Admin Panel.")
    e.target.reset()
  }

  return (
    <div className="w-full">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-12 lg:px-24 xl:px-40 py-20 overflow-hidden">
        
        {/* Animated ambient mesh blobs */}
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-indigo-500/20 blur-[90px] pointer-events-none -z-10 animate-pulse-slow"></div>
        <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyan-400/15 blur-[90px] pointer-events-none -z-10 animate-pulse-slow-reverse"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping"></span>
            Elevating digital frontiers
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-gray-900 dark:text-white">
            Turning bold ideas into <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              digital impact.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mt-4 font-normal">
            We build state-of-the-art websites, SaaS solutions, and marketing engines for leading startups. Sleek, fast, and engineered to convert.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              to="/contact"
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-900 border border-gray-300 dark:border-gray-800 rounded-full font-bold hover:scale-105 active:scale-95 transition-all duration-300"
            >
              View Projects
            </Link>
          </div>
        </motion.div>

        {/* Dashboard Mockup Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="relative max-w-5xl w-full mt-16 group"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500 -z-10"></div>
          <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 overflow-hidden shadow-2xl glass-card">
            {/* Window bar */}
            <div className="h-10 bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-200/50 dark:border-gray-800/50 flex items-center px-4 gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/75"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/75"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/75"></span>
              <div className="mx-auto w-1/3 h-5 rounded bg-gray-200/50 dark:bg-gray-800/50 text-[10px] text-gray-400 flex items-center justify-center font-mono">
                agency.ai/dashboard
              </div>
            </div>
            <img
              src={assets.hero_img || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"}
              alt="Dashboard Preview"
              className="w-full border-t border-gray-200/30 dark:border-gray-800/30 group-hover:scale-[1.01] transition-transform duration-700"
            />
          </div>
        </motion.div>
      </section>

      {/* TRUSTED BY LOGOS */}
      <section className="py-12 border-y border-gray-100 dark:border-gray-900 bg-gray-50/30 dark:bg-[#060b16]/30 overflow-hidden">
        <div className="px-4 sm:px-12 lg:px-24 xl:px-40 flex flex-col items-center gap-6">
          <p className="text-sm font-semibold tracking-widest text-gray-400 dark:text-gray-500 uppercase">
            Trusted by fast-growing startups worldwide
          </p>
          <div className="flex items-center justify-center flex-wrap gap-12 sm:gap-20">
            {company_logos.map((logo, idx) => (
              <img
                key={idx}
                src={logo}
                alt="Partner Brand Logo"
                className="h-6 sm:h-7 opacity-50 dark:opacity-40 hover:opacity-100 dark:hover:opacity-100 transition-opacity duration-300 filter dark:invert"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2">Designed for the future</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Built with uncompromising quality
          </h2>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mt-4 max-w-xl">
            We deliver visual excellence matched with state-of-the-art technologies that outpace regular templates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl glass-card flex flex-col gap-4 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="p-3 bg-gray-100 dark:bg-gray-900 rounded-xl w-max">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATISTICS & COUNTER */}
      <section className="py-16 bg-indigo-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)]"></div>
        <div className="px-4 sm:px-12 lg:px-24 xl:px-40 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <span className="text-4xl sm:text-6xl font-extrabold tracking-tight">
                <Counter end={stat.value} />
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-indigo-100 uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CORE SERVICES PREVIEW */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gray-50/50 dark:bg-[#050913]/30">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-xl">
            <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2">Our Capabilities</span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              Strategic execution across platforms
            </h2>
          </div>
          <Link
            to="/services"
            className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold hover:gap-3 transition-all group"
          >
            Explore all services <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex flex-col gap-6 shadow-sm hover:scale-[1.03] transition-all duration-300"
            >
              <div className="p-3 bg-gray-100 dark:bg-gray-900 rounded-xl w-max">
                <img src={service.icon} alt={service.title} className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{service.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO SHOWCASE */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2">Featured Work</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            High-caliber project delivery
          </h2>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mt-4 max-w-xl">
            We partner with fast-scaling companies to build interfaces and marketing solutions that redefine industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {works.map((work, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-sm transition-all duration-300"
            >
              <div className="overflow-hidden aspect-video bg-gray-100 relative">
                <img
                  src={work.image || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600"}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {work.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors">
                  {work.title}
                </h3>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1 mt-4 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest hover:underline"
                >
                  View Case Study <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gray-50 dark:bg-gray-950/20 relative">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2">Success Stories</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-16 text-gray-900 dark:text-white">
            What our partners say
          </h2>

          <div className="w-full relative min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current" />
                  ))}
                </div>
                <p className="text-lg sm:text-2xl font-medium italic text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div className="mt-8 flex items-center justify-center gap-4">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].author}
                    className="w-12 h-12 rounded-full object-cover border border-indigo-200 dark:border-indigo-900"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {testimonials[activeTestimonial].author}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 mt-10">
            <button
              onClick={handleTestimonialPrev}
              className="p-3 border border-gray-300 dark:border-gray-800 rounded-full hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleTestimonialNext}
              className="p-3 border border-gray-300 dark:border-gray-800 rounded-full hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-95"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 px-4 sm:px-12 lg:px-24 xl:px-40">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-900 to-indigo-950 text-white p-8 sm:p-16 shadow-2xl text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.25),transparent)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.2),transparent)]"></div>
          
          <div className="relative z-10 max-w-2xl flex flex-col items-center gap-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Ready to accelerate your startup metrics?
            </h2>
            <p className="text-indigo-200 text-base sm:text-lg">
              Partner with our award-winning designers and engineers. Let's create something defining.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-full hover:bg-indigo-50 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-black/10"
              >
                Schedule Consultation
              </Link>
              <Link
                to="/pricing"
                className="px-8 py-4 bg-indigo-800 text-white border border-indigo-700 font-bold rounded-full hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all"
              >
                Check Pricing Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gray-50/50 dark:bg-gray-950/20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2">Get in touch</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Let's talk about your project
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
              Fill out the form and a specialist from our design or engineering division will reach out within 24 hours.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              <div className="flex items-center gap-4 text-sm">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-gray-600 dark:text-gray-300 font-semibold">24-hour turnaround callback guarantee</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-gray-600 dark:text-gray-300 font-semibold">Flexible mockups prior to project kickoff</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="p-8 rounded-2xl glass-card border border-gray-200 dark:border-gray-800 shadow-xl flex flex-col gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Name</label>
              <input
                required
                type="text"
                name="name"
                placeholder="John Doe"
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white focus:border-indigo-500 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
              <input
                required
                type="email"
                name="email"
                placeholder="john@example.com"
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white focus:border-indigo-500 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Message</label>
              <textarea
                required
                name="message"
                rows="4"
                placeholder="Tell us about your project goals..."
                className="w-full px-4 py-3 text-sm rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:text-white focus:border-indigo-500 outline-none transition-colors"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Submit Message <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

    </div>
  )
}

export default Home
