'use client'

import { motion } from 'motion/react'
import { 
  Lightbulb, 
  TrendingUp, 
  Users, 
  Heart, 
  Calendar,
  Plus
} from 'lucide-react'

export function ProjectFeatures() {
  const features = [
    {
      icon: Lightbulb,
      title: 'Complementary Tool',
      description: 'The Future Persona tool is currently seen as complementary to traditional scenario planning. It enhances these scenarios by introducing detailed, user-centric personas that embody future conditions, focusing on how people might interact with services in those futures.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: TrendingUp,
      title: 'Fostering Future Literacy',
      description: 'Future personas encourage teams and companies to adopt a future-oriented mindset, improving their readiness for long-term changes by anticipating evolving user needs based on trends, demographic shifts, and technological advancements.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Educational Value for Stakeholders',
      description: 'By illustrating potential future user needs and behaviors, future personas serve as valuable educational tools for stakeholders, helping them understand and plan for future market conditions.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Heart,
      title: 'Value-Centric Approach',
      description: 'The integration of values, particularly through the concept of ValueTrends, addresses a common gap in traditional foresight. Businesses can better engage with value-driven consumer behavior, leading to more meaningful, impactful designs.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Calendar,
      title: 'Long-Term Strategic Planning',
      description: 'Embedding future personas in service design supports long-term planning, enabling proactive adaptation to future challenges and trends while enhancing the foresight process with a more user-focused, value-driven approach.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Plus,
      title: 'Coming Soon',
      description: 'Additional insights and learnings from the Future Persona methodology will be added here as the research continues to evolve.',
      color: 'from-gray-500 to-slate-500'
    }
  ]

  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl text-center mb-6 text-white">
            The benefits of using Future personas
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            What are the potential uses of this original method?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * (index % 3) }}
                className="group relative p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300"
              >
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`inline-flex p-3 bg-gradient-to-br ${feature.color} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Hover effect border */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-20 blur-xl`} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}