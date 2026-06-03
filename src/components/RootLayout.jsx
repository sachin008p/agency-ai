import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import Navabar from './Navabar'
import Footer from './Footer'
import { Toaster } from 'react-hot-toast'

const RootLayout = ({ children, theme, setTheme }) => {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const location = useLocation()

  const outlineRef = useRef(null)
  const dotRef = useRef(null)

  // Scroll progress logic
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Preloader count up
  useEffect(() => {
    let currentProgress = 0
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5
      if (currentProgress >= 100) {
        currentProgress = 100
        clearInterval(interval)
        setTimeout(() => setLoading(false), 400)
      }
      setProgress(currentProgress)
    }, 80)

    return () => clearInterval(interval)
  }, [])

  // Handle cursor movement and link hover
  useEffect(() => {
    let mouseX = 0
    let mouseY = 0
    let dotX = 0
    let dotY = 0

    const speed = 0.15
    const radius = 20

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      const target = e.target
      if (target && target.closest && target.closest('a, button, input, textarea, select, [role="button"], .clickable-cursor')) {
        if (outlineRef.current) {
          outlineRef.current.classList.add('scale-150', 'bg-indigo-500/10', 'border-indigo-400')
        }
        if (dotRef.current) {
          dotRef.current.classList.add('scale-0')
        }
      } else {
        if (outlineRef.current) {
          outlineRef.current.classList.remove('scale-150', 'bg-indigo-500/10', 'border-indigo-400')
        }
        if (dotRef.current) {
          dotRef.current.classList.remove('scale-0')
        }
      }
    }

    window.addEventListener('mousemove', moveCursor)

    const animate = () => {
      dotX += (mouseX - dotX) * speed
      dotY += (mouseY - dotY) * speed

      // Snap to prevent infinite floating point subpixel oscillation when stationary
      if (Math.abs(mouseX - dotX) < 0.1) {
        dotX = mouseX
      }
      if (Math.abs(mouseY - dotY) < 0.1) {
        dotY = mouseY
      }

      const dx = dotX - mouseX
      const dy = dotY - mouseY
      const distance = Math.sqrt(dx * dx + dy * dy)

      let finalX = dotX
      let finalY = dotY

      if (distance > radius) {
        const angle = Math.atan2(dy, dx)
        finalX = mouseX + Math.cos(angle) * radius
        finalY = mouseY + Math.sin(angle) * radius
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) translate(-50%, -50%)`
      }

      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      requestAnimationFrame(animate)
    }

    const animId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(animId)
    }
  }, [])

  // Show scroll top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      {/* Preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-gray-950 text-white"
          >
            <div className="relative flex flex-col items-center">
              {/* Spinner */}
              <div className="h-24 w-24 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold font-mono">{progress}%</span>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <h1 className="text-2xl font-bold tracking-widest bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  AGENCY.AI
                </h1>
                <p className="text-xs text-gray-500 tracking-wider mt-1">
                  CRAFTING DIGITAL EXPERIENCES
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Layout */}
      {!loading && (
        <div className="min-h-screen bg-white dark:bg-[#030712] text-gray-800 dark:text-gray-100 transition-colors duration-300 relative overflow-hidden">
          
          {/* Background Ambient Glows */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow-reverse"></div>

          {/* Scroll progress bar */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 origin-left z-50"
          />

          <Navabar theme={theme} setTheme={setTheme} />

          {/* Router page wrapper animation */}
          <AnimatePresence mode="wait">
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="w-full flex-grow"
            >
              {children}
            </motion.main>
          </AnimatePresence>

          <Footer theme={theme} />

          {/* Scroll-To-Top floating button */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-6 right-6 z-40 p-3 rounded-full glass-card hover:bg-indigo-600 hover:text-white hover:scale-110 active:scale-95 text-indigo-500 shadow-lg transition-all duration-300"
              >
                <ArrowUp className="w-6 h-6" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Custom Cursor Ring */}
          <div
            ref={outlineRef}
            className="custom-cursor-element fixed top-0 left-0 h-10 w-10 rounded-full border border-indigo-500 pointer-events-none z-[9999]"
            style={{ 
              transition: 'scale 0.2s ease-out, background-color 0.2s ease-out, border-color 0.2s ease-out',
              willChange: 'transform'
            }}
          ></div>

          {/* Custom Cursor Dot */}
          <div
            ref={dotRef}
            className="custom-cursor-element fixed top-0 left-0 h-2 w-2 rounded-full bg-indigo-500 pointer-events-none z-[9999]"
            style={{ 
              transition: 'scale 0.15s ease-out',
              willChange: 'transform'
            }}
          ></div>
        </div>
      )}
    </>
  )
}

export default RootLayout
