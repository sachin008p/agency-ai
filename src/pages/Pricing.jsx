import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Info, Calendar, ArrowRight, ShieldCheck } from 'lucide-react'

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("monthly") // monthly or yearly

  const plans = [
    {
      name: "Starter Launch",
      desc: "For small startups looking to establish an aesthetic, high-speed landing page.",
      price: {
        monthly: 1200,
        yearly: 960
      },
      features: [
        "Single Page Landing site",
        "React + Tailwind architecture",
        "Interactive mouse follower",
        "SEO-friendly header mapping",
        "Standard Web3 contact form",
        "3 rounds of design reviews",
        "Standard 14-day delivery"
      ],
      cta: "Book Starter Call",
      popular: false
    },
    {
      name: "Growth Scale",
      desc: "Our most popular plan. Best for Series-A startups requiring custom multi-page sites and blog maps.",
      price: {
        monthly: 3200,
        yearly: 2560
      },
      features: [
        "Up to 8 custom React routes",
        "Framer Motion + GSAP animations",
        "Custom animated hero grid",
        "Blog manager & detail pages",
        "Complete design transfer (Figma)",
        "Slack integration & sync",
        "Premium 21-day delivery",
        "1 month post-launch support"
      ],
      cta: "Start Scaling Today",
      popular: true
    },
    {
      name: "Enterprise Custom",
      desc: "Full-scale custom SaaS software builds, dashboard design, and ongoing dedicated team placement.",
      price: {
        monthly: 6500,
        yearly: 5200
      },
      features: [
        "Unlimited custom pages & components",
        "Dashboard widgets & chart integrations",
        "Advanced web application structure",
        "Priority Slack + Linear sync",
        "Dedicated engineer & designer support",
        "99.9% uptime SLA guarantee",
        "Ongoing monthly updates",
        "24-hour response callback"
      ],
      cta: "Consult Enterprise Division",
      popular: false
    }
  ]

  const comparisonFeatures = [
    { name: "Pages / Routes", starter: "1 Page", growth: "Up to 8 Pages", enterprise: "Unlimited" },
    { name: "Custom Animations", starter: "Basic Hover", growth: "Premium GSAP/Motion", enterprise: "Bespoke Parallax & WebGL" },
    { name: "Figma Source Files", starter: "No", growth: "Yes", enterprise: "Yes + Components Library" },
    { name: "Slack Channel Sync", starter: "No", growth: "Yes", enterprise: "Yes (Priority)" },
    { name: "Developer Assignment", starter: "Shared", growth: "Dedicated Team", enterprise: "Exclusive Squad" },
    { name: "Post-Launch Support", starter: "7 Days", growth: "30 Days", enterprise: "24/7 SLA Support" },
    { name: "API Integrations", starter: "Standard Forms", growth: "SaaS CRM Integration", enterprise: "Full DB & Custom API Systems" },
  ]

  return (
    <div className="w-full py-16">
      
      {/* Intro Header */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-5xl mx-auto text-center mb-10">
        <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Our Rates</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Simple, transparent pricing <br />
          <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
            no hidden agency fees.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto font-normal">
          Select a flexible pricing tier or schedule a custom scoping call for custom SaaS dashboards and platform migrations.
        </p>
      </section>

      {/* Billing Switcher */}
      <section className="flex justify-center items-center gap-4 mb-16 select-none">
        <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-indigo-500' : 'text-gray-400'}`}>
          Bill Monthly
        </span>
        <button
          onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
          className="w-14 h-8 bg-indigo-600 rounded-full p-1 relative transition-colors duration-300 cursor-pointer"
        >
          <div
            className={`w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
              billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
        <span className={`text-sm font-bold flex items-center gap-1.5 ${billingCycle === 'yearly' ? 'text-indigo-500' : 'text-gray-400'}`}>
          Bill Annually
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-[10px] font-extrabold uppercase animate-bounce">
            Save 20%
          </span>
        </span>
      </section>

      {/* Pricing Cards Grid */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 relative ${
              plan.popular
                ? 'border-indigo-500 bg-white dark:bg-gray-950 shadow-xl lg:scale-[1.03]'
                : 'border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-950/50 shadow-sm'
            }`}
          >
            {plan.popular && (
              <span className="absolute top-0 right-8 -translate-y-1/2 bg-indigo-500 text-white text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                Recommended
              </span>
            )}

            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
              <p className="text-gray-400 text-xs mt-2 leading-relaxed h-12">
                {plan.desc}
              </p>

              {/* Price */}
              <div className="my-6">
                <span className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
                  ${billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly}
                </span>
                <span className="text-gray-400 text-sm font-semibold"> / month</span>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-4 border-t border-gray-100 dark:border-gray-900 pt-6">
                {plan.features.map((feat, featIdx) => (
                  <li key={featIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium">
                    <Check className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact"
              className={`w-full text-center py-4 rounded-xl font-bold text-sm transition-all active:scale-[0.98] mt-8 block ${
                plan.popular
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border border-transparent dark:border-gray-800'
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </section>

      {/* Feature Comparison Table */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-6xl mx-auto mb-20 overflow-x-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-2 block">Comparison Grid</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Feature mapping by package
          </h2>
        </div>

        <table className="w-full text-left border-collapse border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
              <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-gray-400">Features</th>
              <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-gray-400">Starter</th>
              <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-indigo-500">Growth</th>
              <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-gray-400">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {comparisonFeatures.map((row, idx) => (
              <tr key={idx} className="border-b border-gray-100 dark:border-gray-900 hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                <td className="p-4 sm:p-5 text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{row.name}</td>
                <td className="p-4 sm:p-5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">{row.starter}</td>
                <td className="p-4 sm:p-5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400">{row.growth}</td>
                <td className="p-4 sm:p-5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">{row.enterprise}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Premium scoping CTA */}
      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 max-w-4xl mx-auto">
        <div className="p-8 rounded-2xl bg-indigo-50/50 dark:bg-[#070e1b]/40 border border-indigo-100 dark:border-indigo-900/50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white">Need a customized subscription plan?</h4>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-md">
                We accommodate specific design scopes, custom web API connections, and dedicated retainer contracts.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shrink-0 hover:scale-105 active:scale-95 transition-all"
          >
            Custom Scoping Request
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Pricing
