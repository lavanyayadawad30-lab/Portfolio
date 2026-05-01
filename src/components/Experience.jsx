import { motion } from 'framer-motion'
import { Award, Users, Code, Trophy } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      icon: <Trophy size={32} />,
      title: 'Smart India Hackathon 2025',
      role: 'National Qualifier',
      period: '2025',
      description: 'Qualified for India\'s largest hackathon with IntelliDash, competing among thousands of teams nationwide.',
      color: 'from-yellow-500 to-orange-500',
      achievements: [
        'Built AI-powered student analytics platform',
        'Implemented ML models for performance prediction',
        'Presented solution to industry experts and judges'
      ]
    },
    {
      icon: <Code size={32} />,
      title: 'OWASP Nest',
      role: 'Open Source Contributor',
      period: '2024 - Present',
      description: 'Contributing to OWASP Nest security project, focusing on tool enhancements and documentation.',
      color: 'from-blue-500 to-cyan-500',
      achievements: [
        'Security tool feature development',
        'Technical documentation improvements',
        'Collaborative code reviews'
      ]
    },
    {
      icon: <Users size={32} />,
      title: 'GNU Mailman',
      role: 'Open Source Contributor',
      period: '2024 - Present',
      description: 'Contributing to GNU Mailman mailing list management software with feature implementations and bug fixes.',
      color: 'from-green-500 to-emerald-500',
      achievements: [
        'Feature development and testing',
        'Bug identification and resolution',
        'Community collaboration'
      ]
    }
  ]

  return (
    <section id="experience" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Experience & <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16">
            Hackathons, open source, and real-world impact
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass dark:glass-dark p-6 rounded-2xl hover:scale-105 transition-transform"
              >
                <div className="flex items-start mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${exp.color} text-white mr-4 flex-shrink-0`}>
                    {exp.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <p className={`text-sm font-medium bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-1`}>
                      {exp.role}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{exp.period}</p>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {exp.description}
                </p>

                <div className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start">
                      <span className={`text-transparent bg-gradient-to-r ${exp.color} bg-clip-text mr-2`}>
                        ▸
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200 p-8 rounded-2xl shadow-md">
              <h3 className="text-2xl font-bold mb-4">Currently Learning</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {['DSA', 'Golang', 'AI/ML'].map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full font-medium shadow-lg"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
