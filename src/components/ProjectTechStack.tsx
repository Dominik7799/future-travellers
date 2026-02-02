'use client'

import { motion } from 'motion/react'

export function ProjectTechStack() {
  const techCategories = [
    {
      category: 'Frontend',
      technologies: [
        { name: 'React', description: 'UI library' },
        { name: 'TypeScript', description: 'Type safety' },
        { name: 'Tailwind CSS', description: 'Styling' },
        { name: 'Framer Motion', description: 'Animations' },
        { name: 'React Query', description: 'Data fetching' },
        { name: 'Zustand', description: 'State management' }
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Backend',
      technologies: [
        { name: 'Node.js', description: 'Runtime' },
        { name: 'Express', description: 'API framework' },
        { name: 'PostgreSQL', description: 'Database' },
        { name: 'Redis', description: 'Caching' },
        { name: 'Socket.io', description: 'Real-time' },
        { name: 'Prisma', description: 'ORM' }
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      category: 'DevOps & Tools',
      technologies: [
        { name: 'Docker', description: 'Containerization' },
        { name: 'AWS', description: 'Cloud hosting' },
        { name: 'GitHub Actions', description: 'CI/CD' },
        { name: 'Terraform', description: 'Infrastructure' },
        { name: 'Datadog', description: 'Monitoring' },
        { name: 'Jest', description: 'Testing' }
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      category: 'AI & Analytics',
      technologies: [
        { name: 'TensorFlow', description: 'ML models' },
        { name: 'OpenAI API', description: 'AI features' },
        { name: 'Mixpanel', description: 'Analytics' },
        { name: 'Segment', description: 'Data pipeline' },
        { name: 'Chart.js', description: 'Visualization' },
        { name: 'Python', description: 'ML scripts' }
      ],
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section id="tech" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Technology Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built with modern, scalable technologies for optimal performance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * categoryIndex }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl" />
              <div className="relative p-8 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`h-1 w-12 bg-gradient-to-r ${category.color} rounded-full`} />
                  <h3 className="text-2xl text-white">
                    {category.category}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={techIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.05 * techIndex }}
                      className="group/tech p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/5 hover:border-white/20"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-white">{tech.name}</p>
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} opacity-0 group-hover/tech:opacity-100 transition-opacity`} />
                      </div>
                      <p className="text-gray-400 text-sm">{tech.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Architecture Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-8 bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-2xl"
        >
          <h3 className="text-2xl mb-4 text-white">Architecture Highlights</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-pink-400 mb-2">Microservices Architecture</p>
              <p className="text-gray-400 text-sm">Scalable and maintainable service separation</p>
            </div>
            <div>
              <p className="text-purple-400 mb-2">Event-Driven Design</p>
              <p className="text-gray-400 text-sm">Asynchronous processing for better performance</p>
            </div>
            <div>
              <p className="text-purple-400 mb-2">Auto-Scaling Infrastructure</p>
              <p className="text-gray-400 text-sm">Handles traffic spikes with zero downtime</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}