import React, { useState } from 'react'
import { motion } from 'motion/react'
import { Globe, Heart, Zap, Shield, CheckCircle2 } from 'lucide-react'
import { teamData } from '../assets/assets'

const About = () => {
  const [selectedMilestone, setSelectedMilestone] = useState(0)

  const milestones = [
    {
      year: "2021",
      title: "The Genesis",
      description: "Founded by three creators with a shared belief that websites shouldn't just be functional—they should be masterpieces of engineering and design."
    },
    {
      year: "2022",
      title: "First Major Series-A Launch",
      description: "Partnered with leading SaaS startups to design platforms that went on to secure $50M+ in funding rounds."
    },
    {
      year: "2023",
      title: "Scaling the Studio",
      description: "Grew the core design and engineering divisions to 20+ operators, introducing modern motion libraries and GSAP into our standard framework."
    },
    {
      year: "2024",
      title: "Global Recognition",
      description: "Nominated for 5 Design Awards, expanding operations across European and Asian markets with new remote hubs."
    },
    {
      year: "2026",
      title: "The AI Revolution",
      description: "Pioneered LLM-powered interactive layouts and automation workflows, establishing ourselves as a premium futuristic agency."
    }
  ]

  const values = [
    {
      title: "Uncompromising Design",
      desc: "We sweat the pixels, hover microinteractions, and transitions because they make the difference between basic and premium.",
      icon: <Heart className="w-6 h-6 text-rose-500" />
    },
    {
      title: "Stripe-Level Performance",
      desc: "A beautiful site that loads slowly is a failure. We optimize assets, preloading strategies, and code splits for lightspeed performance.",
      icon: <Zap className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Pristine Accessibility",
      desc: "Our web components adhere to WCAG standards, ensuring gorgeous design is readable and usable by everyone.",
      icon: <Globe className="w-6 h-6 text-indigo-500" />
    },
    {
      title: "Trust & Transparency",
      desc: "We integrate directly with your teams via Slack and Linear, providing clear timelines and weekly build delivery reviews.",
      icon: <Shield className="w-6 h-6 text-emerald-500" />
    }
  ]

  return (
    <div className="w-full py-16">
      
      {/* Intro Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-20">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Who we are</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Pioneering the next wave of <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            digital craftsmanship.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-3xl mx-auto font-normal">
          We are a specialized studio of designers, writers, developers, and product strategists. We operate at the intersection of beautiful aesthetics and performance engineering.
        </p>
      </section>

      {/* Parallax Story Block */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 py-16 bg-gray-50/50 dark:bg-gray-950/20 border-y border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-indigo-500/10 rounded-2xl blur-xl group-hover:scale-105 transition-transform duration-500 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
              alt="Collaborative meeting at the studio"
              className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3] group-hover:scale-[1.01] transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Journey</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We started in 2021 as a response to the ocean of generic templates online. We realized that startups striving to build premium brands were limited by slow, cookie-cutter agency structures.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Our approach is collaborative. We don't hide behind account managers; you work directly with the designers and engineers building your platform. By focusing on modern frameworks and clean code structure, we ship faster and cleaner.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Slack Collaboration</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Figma Source Files</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Vercel Deployments</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Production-Grade Git</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Milestone Timeline */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Our History</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Milestones along the way
          </h2>
        </div>

        {/* Milestone Buttons */}
        <div className="max-w-4xl mx-auto relative flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Horizontal Line connector */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 hidden md:block -z-10"></div>
          
          {milestones.map((milestone, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedMilestone(idx)}
              className={`px-5 py-3 rounded-full font-bold relative z-10 transition-all active:scale-95 text-sm ${
                selectedMilestone === idx
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-110'
                  : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-200 dark:border-gray-800'
              }`}
            >
              {milestone.year}
            </button>
          ))}
        </div>

        {/* Milestone Details Card */}
        <div className="max-w-2xl mx-auto p-8 rounded-2xl glass-card border border-gray-200/80 dark:border-gray-800/80 shadow-xl text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {milestones[selectedMilestone].title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
            {milestones[selectedMilestone].description}
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gray-50/50 dark:bg-gray-950/20 border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Values</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            What guides our work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {values.map((val, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800/60 bg-white dark:bg-gray-950/50 flex gap-5">
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl h-max shrink-0">
                {val.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{val.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Team Showcase */}
      <section className="py-24 px-4 sm:px-12 lg:px-24 xl:px-40">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Expert Crew</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Meet the designers & developers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {teamData.map((member, idx) => (
            <div
              key={idx}
              className="group overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="overflow-hidden aspect-[4/5] bg-gray-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center mt-auto">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{member.name}</h3>
                {/* Corrected property typo from position to title */}
                <p className="text-xs text-indigo-500 dark:text-indigo-400 font-semibold uppercase tracking-wider mt-1">
                  {member.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default About
