'use client'

import { motion } from 'motion/react'
import { useState, useEffect } from 'react'
import { Home, User, GitBranch, FlaskConical, Wrench, Lightbulb } from 'lucide-react'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const sections = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'future-persona', label: 'Future Persona', icon: User },
    { id: 'intro', label: 'Methodology', icon: GitBranch },
    { id: 'research', label: 'Research', icon: FlaskConical },
    { id: 'methods', label: 'Methods', icon: Wrench },
    { id: 'features', label: 'Benefits', icon: Lightbulb },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white"
          >
            &lt;Project /&gt;
          </motion.div>
          
          <div className="flex items-center gap-2">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <motion.button
                  key={section.id}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => scrollToSection(section.id)}
                  className="group relative px-3 py-2 text-gray-400 hover:text-pink-400 transition-all duration-300"
                  title={section.label}
                >
                  <Icon className="w-5 h-5" />
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300" />
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}