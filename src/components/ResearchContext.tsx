'use client'

import { motion } from 'motion/react'
import { useState } from 'react'
import { StakeholderMap } from './StakeholderMap'
import airportImage from 'figma:asset/a13bc04e836467f16438692f87a087213e8795d8.png'

export function ResearchContext() {
  const [isStakeholderMapActive, setIsStakeholderMapActive] = useState(false)

  return (
    <section id="research" className="relative py-32 px-6 overflow-hidden">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Animated gradient backgrounds */}
      <motion.div 
        className="absolute inset-0"
        initial={false}
        animate={isStakeholderMapActive ? "expanded" : "focused"}
      >
        {/* Background 1: Focused beam (when not active) */}
        <motion.div
          className="absolute inset-0"
          variants={{
            focused: { opacity: 1 },
            expanded: { opacity: 0 }
          }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Single horizontal runway light line below button */}
          <div className="absolute inset-0 flex items-center justify-center" style={{ top: '0' }}>
            {/* Horizontal line of lights */}
            {[...Array(15)].map((_, i) => {
              const spread = -280 + i * 40; // Spacing across horizontal line
              return (
                <motion.div
                  key={`light-${i}`}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    left: `calc(50% + ${spread}px)`,
                    top: 'calc(50% + 100px)', // Positioned below the button
                    background: 'radial-gradient(circle, rgba(236, 72, 153, 1) 0%, rgba(236, 72, 153, 0.6) 50%, transparent 100%)',
                    boxShadow: '0 0 20px rgba(236, 72, 153, 0.8), 0 0 40px rgba(236, 72, 153, 0.4)'
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.3, 0.8]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut",
                    repeatDelay: 0
                  }}
                />
              );
            })}
            
            {/* Ambient glow around button area */}
            <motion.div 
              className="absolute left-1/2 -translate-x-1/2 w-[250px] h-[250px] rounded-full blur-3xl pointer-events-none"
              style={{
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(236, 72, 153, 0.1) 50%, transparent 70%)'
              }}
              animate={{
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>

        {/* Background 2: Expanded gradient (when active) */}
        <motion.div
          className="absolute inset-0"
          variants={{
            focused: { opacity: 0, scale: 0.8 },
            expanded: { opacity: 1, scale: 1 }
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ transformOrigin: 'center center' }}
        >
          {/* More subtle expanding gradient */}
          <div className="absolute inset-0"
               style={{
                 background: 'radial-gradient(circle at center, rgba(236, 72, 153, 0.2) 0%, rgba(236, 72, 153, 0.12) 20%, rgba(147, 51, 234, 0.1) 40%, rgba(147, 51, 234, 0.05) 60%, transparent 80%)'
               }}
          />
          {/* Reduced layers for less intensity */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-pink-500/12 via-purple-500/10 to-pink-500/12 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/8 rounded-full blur-2xl" />
        </motion.div>
      </motion.div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-white">
            Research Context
          </h2>
          
          {/* Descriptive text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 max-w-4xl mx-auto text-white/95 leading-relaxed"
          >
            <p className="text-base md:text-lg mb-6">
              To maintain both commercial and non-commercial performance, airports must adopt a{' '}
              <span className="text-[#f5d0d8] font-medium">resilient, future-ready approach</span>, 
              adapting swiftly to both local and global changes. Central to this resilience is understanding 
              the needs of all users - particularly passengers, whose values shape their{' '}
              <span className="text-[#f5d0d8] font-medium">travel behaviours and expectations</span>. 
              By aligning with these evolving values, airports can position themselves more effectively 
              as adaptable, future-proof transportation hubs.
            </p>
            <p className="text-2xl font-semibold text-[#f5d0d8]">
              Let's examine the stakeholders of the airport
            </p>
          </motion.div>
        </motion.div>

        {/* Stakeholder Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full min-h-[900px] flex items-center justify-center"
        >
          <StakeholderMap 
            isActive={isStakeholderMapActive} 
            setIsActive={setIsStakeholderMapActive} 
          />
        </motion.div>

        {/* Featured Image with Vignette - Below Stakeholder Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 mb-12 max-w-5xl mx-auto relative rounded-2xl overflow-hidden group cursor-pointer"
        >
          {/* Vignette overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none" 
               style={{
                 background: 'radial-gradient(ellipse at center, transparent 0%, transparent 30%, rgba(0, 0, 0, 0.4) 70%, rgba(0, 0, 0, 0.8) 100%)'
               }}
          />
          
          {/* Image with zoom and blur effect on hover */}
          <img
            src={airportImage}
            alt="Futuristic airport terminal"
            className="w-full h-auto object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:blur-sm"
            style={{ aspectRatio: '16/9' }}
          />
          
          {/* Research Question Overlay - appears on hover */}
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out px-8">
            <div className="text-center max-w-3xl">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-3xl md:text-4xl font-semibold mb-6 text-[#ec4899]">
                  Research question
                </h3>
                <p className="text-xl md:text-2xl text-white leading-relaxed drop-shadow-lg">
                  How can scenario planning be integrated with persona building to develop future-oriented personas for examining future airport services in commercial aviation?
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}