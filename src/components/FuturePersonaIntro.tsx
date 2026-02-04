'use client'

import { motion } from 'motion/react'
import { X, Equal } from 'lucide-react'
import exampleImage from 'figma:asset/6599b560c5c529b96ce91e1ec9db51b7e6386199.png'
import mobileImage from 'figma:asset/dea701166a1d87b70e24819e5808d35b742dbb2e.png'

export function FuturePersonaIntro() {
  return (
    <>
      {/* First Section: Image and Text */}
      <section id="future-persona" className="relative py-20 px-6 overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-600 via-pink-500 to-fuchsia-600" />
        
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8 }}
              className="relative group h-full"
            >
              <div className="relative rounded-2xl overflow-hidden h-full min-h-[500px]">
                {/* Mobile Image - visible only on small screens */}
                <img
                  src={mobileImage}
                  alt="Future Persona - Person in futuristic environment"
                  className="md:hidden w-full h-full object-cover object-center rounded-2xl shadow-2xl transition-transform duration-[6000ms] ease-out group-hover:scale-110"
                />
                {/* Desktop Image - visible only on medium screens and up */}
                <img
                  src={exampleImage}
                  alt="Future Persona - Person in futuristic environment"
                  className="hidden md:block w-full h-full object-cover object-left rounded-2xl shadow-2xl transition-transform duration-[6000ms] ease-out group-hover:scale-110"
                />
                {/* Image overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-white/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            </motion.div>

            {/* Text Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8 }}
              className="space-y-6 h-full flex flex-col justify-center"
            >
              <div className="space-y-2 p-4">
                <motion.h2
                  className="text-4xl md:text-5xl lg:text-6xl text-white leading-tight"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  Future Persona:
                </motion.h2>
                <motion.p
                  className="text-2xl md:text-3xl text-white/90"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  Envisioning Tomorrow's Users.
                </motion.p>
              </div>

              <motion.div
                className="space-y-4 text-white/95"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.p
                  className="text-base md:text-lg leading-relaxed p-4 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-default"
                  whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                >
                  Personas are tools used in design, marketing and business to understand the needs and wants of users as they interact with services and products. They are based on research.
                </motion.p>

                <motion.p
                  className="text-base md:text-lg leading-relaxed p-4 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-default"
                  whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                >
                  Future Personas extend this traditional use to anticipate the future wants, needs and journey of clients as they interact with future services or products. They are also based on research. While it is not possible to predict the future, it is possible to suggest plausible future personas based on{' '}
                  <span className="font-medium text-white">trends</span> that we see today shaping our world.
                </motion.p>

                <motion.p
                  className="text-base md:text-lg leading-relaxed p-4 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-default"
                  whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                >
                  Future personas could enable organizations to proactively prepare for changing consumer behaviors and emerging market needs, despite the uncertainty about the future.
                </motion.p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Second Section: Three Panel Layout */}
      <section id="intro" className="relative py-20 px-6 overflow-hidden">
        {/* Background - matching Project Overview */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black" />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-center mb-12 text-white">
              Methodology
            </h2>
          </motion.div>

          {/* Three Panel Layout with symbols between */}
          <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
            
            {/* Panel 1: Scenario Planning */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0 }}
              className="relative bg-[#242824] rounded-2xl p-8 pb-6 border border-teal-500/20 w-full lg:w-80 flex flex-col"
            >
              {/* Title with Shimmer Effect */}
              <div className="min-h-[80px] flex items-start mb-6">
                <h3 className="text-3xl md:text-4xl text-teal-400 font-light tracking-wide relative overflow-hidden">
                  Scenario Planning
                  {/* Shimmer overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{
                      duration: 1.5,
                      delay: 0.8,
                      ease: "easeInOut"
                    }}
                  />
                </h3>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-6 flex flex-col">
                <div className="space-y-4 flex-1">
                  <h4 className="text-lg text-white/90">What is it?</h4>
                  <p className="text-sm md:text-base text-white/70 leading-relaxed">
                    It is a strategic method that explores multiple, plausible futures to help organisations anticipate change and make flexible long-term decisions.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-teal-400">
                    The result is a set of well-defined scenarios.
                  </p>
                </div>
              </div>

              {/* Subtle gradient effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/5 to-transparent pointer-events-none" />
            </motion.div>

            {/* Multiply Symbol */}
            <div className="hidden lg:flex items-center justify-center self-center">
              <X className="w-12 h-12 text-white/40" strokeWidth={2.5} />
            </div>

            {/* Multiply Symbol - Mobile (Vertical) */}
            <div className="flex lg:hidden items-center justify-center">
              <X className="w-12 h-12 text-white/40" strokeWidth={2.5} />
            </div>

            {/* Panel 2: Persona Creation */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative bg-[#242824] rounded-2xl p-8 pb-6 border border-purple-500/20 w-full lg:w-80 flex flex-col"
            >
              {/* Title with Shimmer Effect */}
              <div className="min-h-[80px] flex items-start mb-6">
                <h3 className="text-3xl md:text-4xl text-purple-400 font-light tracking-wide relative overflow-hidden">
                  Persona creation
                  {/* Shimmer overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{
                      duration: 1.5,
                      delay: 2.5,
                      ease: "easeInOut"
                    }}
                  />
                </h3>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-6 flex flex-col">
                <div className="space-y-4 flex-1">
                  <h4 className="text-lg text-white/90">What is it?</h4>
                  <p className="text-sm md:text-base text-white/70 leading-relaxed">
                    Persona creation is a research-based method that develops fictional characters representing key user types to help teams understand and empathize with target audiences.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-purple-400">
                    The result is a set of detailed persona profiles.
                  </p>
                </div>
              </div>

              {/* Subtle gradient effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none" />
            </motion.div>

            {/* Equal Symbol */}
            <div className="hidden lg:flex items-center justify-center self-center">
              <Equal className="w-12 h-12 text-white/40" strokeWidth={2.5} />
            </div>

            {/* Equal Symbol - Mobile (Vertical) */}
            <div className="flex lg:hidden items-center justify-center">
              <Equal className="w-12 h-12 text-white/40" strokeWidth={2.5} />
            </div>

            {/* Panel 3: Future Personas (Synthesis) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative bg-[#242824] rounded-2xl p-8 pb-6 border border-pink-500/20 w-full lg:w-80 flex flex-col"
            >
              {/* Title with Shimmer Effect */}
              <div className="min-h-[80px] flex items-start mb-6">
                <h3 className="text-3xl md:text-4xl text-pink-400 font-light tracking-wide relative overflow-hidden">
                  Future Personas
                  {/* Shimmer overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{
                      duration: 1.5,
                      delay: 4.2,
                      ease: "easeInOut"
                    }}
                  />
                </h3>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-6 flex flex-col">
                <div className="space-y-4 flex-1">
                  <h4 className="text-lg text-white/90">What is it?</h4>
                  <p className="text-sm md:text-base text-white/70 leading-relaxed">
                    Future Personas is a strategic design approach that combines scenario planning and persona creation to envision plausible future user archetypes.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-pink-400 leading-relaxed">
                    The result is a set of future persona profiles that reflect potential user needs, behaviours, and values in different future contexts, guiding innovation and long-term planning.
                  </p>
                </div>
              </div>

              {/* Subtle gradient effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-500/5 to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}