'use client'

import { motion } from 'motion/react'
import { ExternalLink, Github } from 'lucide-react'
import exampleImage from 'figma:asset/2d74d4dfa355b79ab1cf5e53b11950751264c252.png'

export function ProjectHero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black z-0" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 bg-pink-500/10 border border-pink-500/30 rounded-full text-pink-400 mb-8">
            Featured Project
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent"
        >
          FUTURE TRAVELLERS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-pink-500 font-semibold mb-4 max-w-3xl mx-auto"
        >
          CREATING FUTURE PERSONAS
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg text-white mb-12 max-w-3xl mx-auto"
        >
          An innovative design approach based on design foresight and persona creation
        </motion.p>

        {/* Project showcase image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src={exampleImage}
              alt="Future Travellers - Futuristic persona design"
              className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
            />
            {/* Text overlay on the right side */}
            <div className="absolute right-8 bottom-8 text-right">
              <p className="text-white text-lg md:text-xl leading-relaxed drop-shadow-lg whitespace-nowrap">
                A master thesis by Dominik Blasko
              </p>
              <p className="text-white text-sm md:text-base leading-relaxed drop-shadow-lg whitespace-nowrap mt-1">
                Aalborg University in Copenhagen
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}