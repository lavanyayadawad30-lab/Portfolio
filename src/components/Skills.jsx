import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      color: 'bg-blue-500',
      textColor: 'text-blue-700',
      bgColor: 'bg-blue-100',
      skills: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS']
    },
    {
      title: 'Frameworks',
      color: 'bg-purple-500',
      textColor: 'text-purple-700',
      bgColor: 'bg-purple-100',
      skills: ['React', 'Node.js', 'Express.js', 'Flask']
    },
    {
      title: 'Data & AI',
      color: 'bg-green-500',
      textColor: 'text-green-700',
      bgColor: 'bg-green-100',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Machine Learning', 'MongoDB', 'MySQL']
    },
    {
      title: 'Tools',
      color: 'bg-orange-500',
      textColor: 'text-orange-700',
      bgColor: 'bg-orange-100',
      skills: ['Git & GitHub', 'Supabase', 'Figma', 'Canva']
    }
  ]

  return (
    <section id="skills" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Tech <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Stack</span>
          </h2>
          <p className="text-center text-gray-600 mb-16">
            Technologies I work with
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              >
                <h3 className={`text-2xl font-bold mb-6 ${category.textColor}`}>
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`px-5 py-2.5 ${category.bgColor} ${category.textColor} rounded-lg font-medium shadow-sm cursor-default`}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
