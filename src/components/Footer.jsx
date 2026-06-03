import React from 'react'
import { Link } from 'react-router-dom'
import assets from '../assets/assets'
import { toast } from 'react-hot-toast'

const Footer = ({ theme }) => {

  const handleSubscribe = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const email = formData.get('email')
    
    if (!email) return

    const newSub = {
      id: Date.now(),
      email,
      date: new Date().toLocaleDateString()
    }

    // Retrieve and append to localStorage subscribers array
    const currentSubs = JSON.parse(localStorage.getItem('agency_subscribers') || '[]')
    currentSubs.unshift(newSub)
    localStorage.setItem('agency_subscribers', JSON.stringify(currentSubs))

    toast.success("Subscribed to briefing! Check the Admin Panel.")
    e.target.reset()
  }

  return (
    <footer className="bg-gray-50 dark:bg-[#060a13] pt-16 mt-24 px-4 sm:px-12 lg:px-24 xl:px-40 border-t border-gray-100 dark:border-gray-900 transition-colors duration-300">
      
      {/* Footer Top */}
      <div className="flex justify-between lg:items-start max-lg:flex-col gap-12">
        
        {/* Left Side: Brand info */}
        <div className="space-y-6 text-sm text-gray-600 dark:text-gray-400 max-w-md">
          <img 
            src={theme === 'dark' ? assets.logo_dark : assets.logo}
            className="w-28 sm:w-36 transition-transform duration-300 hover:scale-[1.01]"
            alt="AGENCY.AI logo"
          />
          <p className="leading-relaxed">
            From initial strategy workshops to high-performance React deployment, we design digital landmarks that capture market share.
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            <li><Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link></li>
            <li><Link to="/services" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Projects</Link></li>
            <li><Link to="/pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Right Side: Newsletter */}
        <div className="text-gray-600 dark:text-gray-400 max-w-sm w-full">
          <h3 className="font-bold text-gray-900 dark:text-white">Subscribe to our Briefing</h3>
          <p className="text-xs sm:text-sm mt-2 mb-6 leading-relaxed">
            Get technical reviews on front-end architecture, SEO growth vectors, and design tools, directly to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 text-sm w-full">
            <input 
              required
              name="email"
              type="email" 
              placeholder="name@company.com"
              className="w-full px-4 py-3 text-xs sm:text-sm outline-none rounded-xl text-gray-900 dark:text-gray-200 bg-white dark:bg-gray-950 border border-gray-350 dark:border-gray-800 focus:border-indigo-500 transition-colors"
            />
            <button 
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl px-5 py-3 transition-all active:scale-[0.98] shrink-0 text-xs sm:text-sm cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <hr className="border-gray-200 dark:border-gray-900 my-8"></hr>

      {/* Footer Bottom */}
      <div className="pb-8 text-xs sm:text-sm text-gray-500 dark:text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-medium text-center sm:text-left">
          Copyright 2026 © AGENCY.AI — All Rights Reserved.
        </p>
        <div className="flex items-center gap-4 select-none">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:opacity-75 transition-opacity">
            <img src={assets.facebook_icon} alt="Facebook" className="w-5 h-5 filter dark:invert" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:opacity-75 transition-opacity">
            <img src={assets.twitter_icon} alt="Twitter" className="w-5 h-5 filter dark:invert" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:opacity-75 transition-opacity">
            <img src={assets.instagram_icon} alt="Instagram" className="w-5 h-5 filter dark:invert" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:opacity-75 transition-opacity">
            <img src={assets.linkedin_icon} alt="LinkedIn" className="w-5 h-5 filter dark:invert" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer