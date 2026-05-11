import React, { useEffect, useRef, useState } from 'react'
import Navabar from './components/Navabar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ContactUs from './components/ContactUs'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  )

  const outlineRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    let mouseX = 0
    let mouseY = 0

    let dotX = 0
    let dotY = 0

    const speed = 0.15
    const radius = 20 // ring radius (40px / 2)

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("mousemove", moveCursor)

    const animate = () => {
      // smooth dot follow
      dotX += (mouseX - dotX) * speed
      dotY += (mouseY - dotY) * speed

      // 👉 distance between dot & ring center
      const dx = dotX - mouseX
      const dy = dotY - mouseY
      const distance = Math.sqrt(dx * dx + dy * dy)

      let finalX = dotX
      let finalY = dotY

      // 👉 limit dot inside circle
      if (distance > radius) {
        const angle = Math.atan2(dy, dx)
        finalX = mouseX + Math.cos(angle) * radius
        finalY = mouseY + Math.sin(angle) * radius
      }

      // dot
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${finalX}px, ${finalY}px) translate(-50%, -50%)`
      }

      // ring (exact cursor)
      if (outlineRef.current) {
        outlineRef.current.style.transform =
          `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("mousemove", moveCursor)
    }
  }, [])

  return (
    <div className='dark:bg-black relative'>
      <Toaster />

      <Navabar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Teams />
      <ContactUs />
      <Footer theme={theme} />

      {/* Cursor Ring */}
      <div
        ref={outlineRef}
        className='fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-9999'
        style={{ transition: 'transform 0.1s ease-out' }}
      ></div>

      {/* Cursor Dot */}
      <div
        ref={dotRef}
        className='fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-9999'
      ></div>

    </div>
  )
}

export default App
