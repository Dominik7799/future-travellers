'use client'

import { motion } from 'motion/react'
import { Calendar, Users, Clock } from 'lucide-react'

export function ProjectOverview() {
  const stats = [
    { icon: Calendar, label: 'Timeline', value: '6 Months' },
    { icon: Users, label: 'Team Size', value: '4 Developers' },
    { icon: Clock, label: 'Status', value: 'Completed' },
  ]

  return (
    <section id="overview" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Project Overview
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="group relative p-8 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl hover:border-pink-500/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 to-pink-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
                <div className="relative z-10">
                  <Icon className="w-10 h-10 text-pink-400 mb-4" />
                  <p className="text-gray-400 mb-2">{stat.label}</p>
                  <p className="text-2xl text-white">{stat.value}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div>
            <h3 className="text-2xl mb-4 text-white">The Challenge</h3>
            <p className="text-gray-400 leading-relaxed">
              Many teams struggle with fragmented task management tools that don't integrate well with their existing workflows. 
              Communication gaps and lack of visibility into project progress lead to missed deadlines and decreased productivity.
            </p>
          </div>
          <div>
            <h3 className="text-2xl mb-4 text-white">The Solution</h3>
            <p className="text-gray-400 leading-relaxed">
              TaskFlow Pro provides an all-in-one platform that combines task management, team collaboration, 
              and AI-powered analytics. Real-time updates, intuitive drag-and-drop interfaces, 
              and smart notifications keep everyone aligned and productive.
            </p>
          </div>
        </motion.div>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 p-8 bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-2xl"
        >
          <h3 className="text-2xl mb-6 text-white">Key Highlights</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
              <div>
                <p className="text-white mb-1">40% Increase in Team Productivity</p>
                <p className="text-gray-400 text-sm">Measured over 3-month post-launch period</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
              <div>
                <p className="text-white mb-1">10,000+ Active Users</p>
                <p className="text-gray-400 text-sm">Within first 6 months of launch</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
              <div>
                <p className="text-white mb-1">99.9% Uptime</p>
                <p className="text-gray-400 text-sm">Reliable infrastructure and monitoring</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
              <div>
                <p className="text-white mb-1">4.8/5 User Rating</p>
                <p className="text-gray-400 text-sm">Based on 2,500+ reviews</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}