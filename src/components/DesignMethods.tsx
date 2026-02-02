'use client'

import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { 
  BookOpen, 
  Users, 
  Map, 
  MessageCircle, 
  Globe, 
  GitBranch, 
  Lightbulb, 
  Boxes, 
  Heart, 
  Wrench 
} from 'lucide-react'

interface Method {
  id: number
  title: string
  description: string
  icon: React.ElementType
  color: string
}

const methods: Method[] = [
  {
    id: 1,
    title: "Desk research",
    description: "This method will be employed to collect existing data and insights specifically on future developments in airport service design and operations, with a focus on Copenhagen Airport.",
    icon: BookOpen,
    color: "text-blue-400"
  },
  {
    id: 2,
    title: "Stakeholder maps",
    description: "A stakeholder map will be developed to identify and categorise all relevant parties involved in or affected by Copenhagen Airport's operations and future developments.",
    icon: Users,
    color: "text-purple-400"
  },
  {
    id: 3,
    title: "User Journey mapping",
    description: "User journey maps will be created to depict the current state of the airport experience, and also construct comparative maps of the experience 25 years in the past and projections for 25 years into the future.",
    icon: Map,
    color: "text-green-400"
  },
  {
    id: 4,
    title: "Interviews",
    description: "Interviews will be conducted with travellers to collect qualitative data and personal stories about their airport experience and attitude towards air travel.",
    icon: MessageCircle,
    color: "text-pink-400"
  },
  {
    id: 5,
    title: "PESTLE method",
    description: "This analytical approach will be discussed and considered to horizon scan, identifying and evaluating the Political, Economic, Social, Technological, Legal, and Environmental factors that might impact airports in the future.",
    icon: Globe,
    color: "text-cyan-400"
  },
  {
    id: 6,
    title: "Scenario cross method",
    description: "This method will be utilised to structure and analyse the data collected, organising it within a framework that explores various future personas.",
    icon: GitBranch,
    color: "text-orange-400"
  },
  {
    id: 7,
    title: "Workshop",
    description: "Workshops will be held to test initial findings and concepts and to gather feedback from participants to refine the project's direction and focus.",
    icon: Lightbulb,
    color: "text-yellow-400"
  },
  {
    id: 8,
    title: "Lofi prototype",
    description: "This approach involves creating a low-fidelity prototype of proposed solutions or services to test their viability and gather preliminary user feedback.",
    icon: Boxes,
    color: "text-indigo-400"
  },
  {
    id: 9,
    title: "Empathy maps",
    description: "Empathy maps will be used to delve deeper into understanding the persona details, exploring the emotions, thoughts, and behaviors of different airport users to inform design decisions.",
    icon: Heart,
    color: "text-rose-400"
  },
  {
    id: 10,
    title: "Toolkit",
    description: "The development of a toolkit will serve as the final product of the thesis, providing comprehensive instructions and support for creating the future personas.",
    icon: Wrench,
    color: "text-teal-400"
  }
]

export function DesignMethods() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section id="methods" className="relative py-20 px-6 overflow-hidden">
      {/* Background matching Project Overview */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-center mb-16 text-white">
            List of Design Tools and Methods Used
          </h2>
        </motion.div>

        {/* Methods List - Single Column */}
        <div className="space-y-4">
          {methods.map((method, index) => {
            const Icon = method.icon
            const isHovered = hoveredCard === method.id

            return (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.05,
                  ease: "easeOut"
                }}
                onMouseEnter={() => setHoveredCard(method.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                {/* Card - styled like ProjectOverview panels */}
                <motion.div
                  className="relative p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl hover:border-pink-500/50 transition-all duration-300 overflow-hidden"
                  animate={{
                    borderColor: isHovered ? 'rgba(236, 72, 153, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 to-pink-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    {/* Title with Icon - Always visible */}
                    <div className="flex items-center gap-4">
                      <Icon className={`w-8 h-8 ${method.color} flex-shrink-0`} strokeWidth={2} />
                      <h3 className="text-xl md:text-2xl text-white font-light">
                        {method.title}
                      </h3>
                    </div>
                    
                    {/* Expandable Description - Only on hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ 
                            height: "auto", 
                            opacity: 1,
                            transition: {
                              height: { duration: 0.5, ease: "easeOut" },
                              opacity: { duration: 0.6, delay: 0.15 }
                            }
                          }}
                          exit={{ 
                            height: 0, 
                            opacity: 0,
                            transition: {
                              height: { duration: 0.3, ease: "easeIn" },
                              opacity: { duration: 0.2 }
                            }
                          }}
                          className="overflow-hidden"
                        >
                          <motion.p
                            className="text-sm md:text-base text-gray-400 leading-relaxed pt-4 pl-12"
                            initial={{ y: -10 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.4 }}
                          >
                            {method.description}
                          </motion.p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}