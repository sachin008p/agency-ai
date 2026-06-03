import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ExternalLink, Sparkles, Flame, Percent, Code } from 'lucide-react'
import assets from '../assets/assets'

const Portfolio = () => {
  const [filter, setFilter] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = ["All", "SaaS / Web", "Mobile", "Branding", "AI"]

  const projects = [
    {
      id: 1,
      title: "Mobile App Marketing",
      category: "Mobile",
      image: assets.work_mobile_app,
      client: "MoveFit Inc.",
      desc: "Developed a pre-launch landing page and visual marketing kit that garnered 20,000+ app store pre-registrations in 14 days.",
      details: "The client needed a hyper-responsive mobile app preview page that loaded under 800ms and delivered a high-converting waitlist capture sequence. We crafted custom CSS illustrations and an interactive product tour.",
      metrics: {
        label: "Waitlist Registrations",
        value: "23,400+"
      },
      tags: ["React", "Tailwind CSS", "Framer Motion", "Figma"]
    },
    {
      id: 2,
      title: "Dashboard Management UI",
      category: "SaaS / Web",
      image: assets.work_dashboard_management,
      client: "Synergy Enterprise",
      desc: "Architected a premium data management dashboard with custom graphs, responsive widgets, and real-time alerts.",
      details: "A legacy CRM dashboard was slowing down agents. We built a custom React SPA dashboard utilizing highly optimized state rendering, responsive grid structures, and full accessibility compliance.",
      metrics: {
        label: "Load Time Decreased",
        value: "-64%"
      },
      tags: ["React", "Tailwind CSS", "Recharts", "Lucide Icons"]
    },
    {
      id: 3,
      title: "Fitness App Launch",
      category: "Mobile",
      image: assets.work_fitness_app,
      client: "Flexor Wellness",
      desc: "Launched a complete marketing framework, brand identity, and asset library for a premium fitness subscription service.",
      details: "To stand out in the crowded fitness sector, Flexor needed Apple-level presentation graphics and a sleek, modern subscription pipeline. We crafted a custom marketing hub and optimized sales copy.",
      metrics: {
        label: "Conversion Lift",
        value: "+41%"
      },
      tags: ["Marketing", "Copywriting", "Figma", "Branding"]
    },
    {
      id: 4,
      title: "AI-Driven Customer Engine",
      category: "AI",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
      client: "ChatVibe Ltd",
      desc: "Integrated a custom generative conversational agent into an existing support dashboard, reducing customer service queue times.",
      details: "ChatVibe needed an smart helpdesk assistant that could parse product documentation and answer user support tickets instantly. We built the front-end layout and mock-integrated it with an API service.",
      metrics: {
        label: "Automation Rate",
        value: "72%"
      },
      tags: ["React", "Tailwind CSS", "OpenAI API", "WebSockets"]
    },
    {
      id: 5,
      title: "Vapor Brand Identity System",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1634973357973-f2ed255753e1?auto=format&fit=crop&q=80&w=600",
      client: "Vapor Beverages",
      desc: "Designed the logo, color systems, packaging layouts, and digital branding assets for an organic energy drink brand.",
      details: "Vapor Beverages required a minimalist, modern, premium brand look that would appeal to tech workers and builders. We developed an elegant visual kit and dark-theme style guidelines.",
      metrics: {
        label: "Brand Impression Lift",
        value: "+110%"
      },
      tags: ["Branding", "Vector Design", "Packaging", "Figma"]
    }
  ]

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <div className="w-full py-16">
      
      {/* Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-16">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Our Portfolio</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Crafting digital landmarks <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            that command attention.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto font-normal">
          A showcase of our premium front-end designs, SaaS product dashboards, brand identities, and custom marketing launches.
        </p>
      </section>

      {/* Category Tabs */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-6xl mx-auto mb-12 flex flex-wrap justify-center items-center gap-3">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full font-bold transition-all text-sm active:scale-95 cursor-pointer ${
              filter === cat
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-gray-100 dark:bg-gray-950 text-gray-500 dark:text-gray-400 border border-transparent dark:border-gray-900 hover:bg-gray-200 dark:hover:bg-gray-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Projects Grid */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-7xl mx-auto">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Project Image */}
                <div className="overflow-hidden aspect-video bg-gray-100 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-indigo-600/90 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Project Brief */}
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs text-indigo-500 dark:text-indigo-400 font-bold uppercase tracking-widest">
                    {project.client}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-3 line-clamp-3 leading-relaxed flex-grow">
                    {project.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest group-hover:gap-3 transition-all">
                    View Case Details <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[11000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-gray-100 dark:bg-gray-900 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-10 flex flex-col gap-6">
                {/* Header info */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                    {selectedProject.client} — {selectedProject.category}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-1">
                    {selectedProject.title}
                  </h2>
                </div>

                {/* Hero Image */}
                <div className="rounded-2xl overflow-hidden aspect-video bg-gray-100">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Grid Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Long Details */}
                  <div className="sm:col-span-2 space-y-4">
                    <h4 className="font-bold text-gray-900 dark:text-white">Project Case Details</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {selectedProject.details}
                    </p>
                  </div>

                  {/* Impact Metric & Tech */}
                  <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 flex flex-col justify-center items-center text-center">
                    <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                      {selectedProject.metrics.value}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1">
                      {selectedProject.metrics.label}
                    </span>
                  </div>
                </div>

                {/* Technology Badges */}
                <div className="border-t border-gray-100 dark:border-gray-900 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1">
                    <Code className="w-4 h-4 text-indigo-500" /> Technologies Employed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="px-3.5 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default Portfolio
