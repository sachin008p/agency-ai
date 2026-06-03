import React from 'react'
import { motion } from 'motion/react'
import { Check, Settings, MessageSquare, ShieldAlert, Sparkles, Lightbulb, Compass, Award } from 'lucide-react'
import assets from '../assets/assets'

const Services = () => {

  const servicesList = [
    {
      title: "Digital Advertising",
      desc: "High-ROI campaigns targeting intent and interests. We optimize Google Search, Meta Ads, and LinkedIn campaigns for performance startups.",
      icon: assets.ads_icon,
      deliverables: [
        "Ad Account Audits",
        "Competitor Bid Analysis",
        "Creative Strategy & Mockups",
        "A/B Landing Page Testing",
        "Weekly ROI Reporting"
      ]
    },
    {
      title: "Content Marketing",
      desc: "Grow organic impressions and capture high-intent search volume. We plan, execute, and scale SEO content maps that build search authority.",
      icon: assets.marketing_icon,
      deliverables: [
        "Keyword Cluster Research",
        "Competitor Content Gaps",
        "Authority Pillar Planning",
        "On-Page Technical SEO audits",
        "Backlink Outreach Campaigns"
      ]
    },
    {
      title: "Content & Copywriting",
      desc: "Premium, clear copywriting that turns website visitors into buyers. We write high-fidelity copy, case studies, blogs, and documentation.",
      icon: assets.content_icon,
      deliverables: [
        "Conversion-Focused Web Copy",
        "Technical Whitepapers & Docs",
        "SEO-Optimized Blog Writing",
        "High-Conversion Email Sequences",
        "SaaS Case Study Writing"
      ]
    },
    {
      title: "Social Growth",
      desc: "Build community loops on LinkedIn, X, and Instagram. We construct content engines that generate viral brand authority.",
      icon: assets.social_icon,
      deliverables: [
        "Social Content Roadmaps",
        "Thread & Slide Design",
        "Brand Voice Definition",
        "Community engagement loops",
        "Influencer partner setups"
      ]
    }
  ]

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      desc: "We dive deep into your startup metrics, customer profiles, and competitive landscapes to build a concrete execution roadmap.",
      icon: <Lightbulb className="w-6 h-6 text-indigo-500" />
    },
    {
      step: "02",
      title: "High-Fidelity Design",
      desc: "Our design team structures premium wireframes and responsive layouts in Figma, establishing your signature visual identity.",
      icon: <Compass className="w-6 h-6 text-cyan-500" />
    },
    {
      step: "03",
      title: "Engineering",
      desc: "We write clean, high-performance React code using Tailwind CSS, Framer Motion, and GSAP. Clean components, no bloat.",
      icon: <Settings className="w-6 h-6 text-purple-500" />
    },
    {
      step: "04",
      title: "Launch & Optimize",
      desc: "We publish to Vercel/AWS edge servers, optimize PageSpeed insights to 99+, and set up robust analytics tracking for scale.",
      icon: <Award className="w-6 h-6 text-emerald-500" />
    }
  ]

  const serviceFaqs = [
    {
      q: "How long does a standard website project take?",
      a: "A typical high-end landing page project takes 3-4 weeks. Complex SaaS dashboard builds or multi-page corporate sites take 6-8 weeks, depending on requirements."
    },
    {
      q: "Do you offer post-launch support and maintenance?",
      a: "Yes, we offer ongoing SLA maintenance contracts that include weekly speed audits, dependency updates, copy adjustments, and priority technical support."
    },
    {
      q: "Do we own the design files and repository code?",
      a: "100%. Once final payment is settled, all Figma design assets, React project folders, and active GitHub repositories are transferred entirely to your organization."
    }
  ]

  return (
    <div className="w-full py-16">
      
      {/* Intro Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-20">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Our Services</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Strategic capabilities <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            engineered for growth.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-3xl mx-auto font-normal">
          From custom front-end applications with immersive animations to conversion marketing pipelines, we deliver end-to-end digital assets.
        </p>
      </section>

      {/* Services Grid */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {servicesList.map((service, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gray-100 dark:bg-gray-900 rounded-2xl w-max">
                    <img src={service.icon} alt={service.title} className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{service.title}</h2>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="border-t border-gray-100 dark:border-gray-900 pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Core Deliverables</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.deliverables.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-300">
                      <Check className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gray-50/50 dark:bg-gray-950/20 border-y border-gray-100 dark:border-gray-900 my-16">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Execution Method</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            How we bring ideas to life
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 hidden md:block -z-10"></div>
          
          {processSteps.map((step, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 shadow-sm flex flex-col gap-4 relative">
              <span className="absolute top-4 right-4 text-xs font-mono font-bold text-indigo-500/30 dark:text-indigo-400/20 text-3xl">
                {step.step}
              </span>
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl w-max">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2">{step.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services mini FAQ */}
      <section className="py-16 px-4 sm:px-12 lg:px-24 xl:px-40 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">FAQ</span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Common questions on engagement
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {serviceFaqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex flex-col gap-2">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">{faq.q}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Services
