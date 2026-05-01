import { motion } from 'framer-motion'
import { useState } from 'react'
import { Github, ExternalLink, X, Sparkles } from 'lucide-react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      title: 'IntelliDash',
      tagline: 'AI-Powered Student Analytics Dashboard',
      description: 'A comprehensive analytics platform that uses machine learning to predict student performance and provide actionable insights.',
      fullDescription: 'IntelliDash is an intelligent dashboard that analyzes student data using advanced ML algorithms. It features Linear Regression and Random Forest models trained on 10,000+ records to predict academic outcomes. The platform includes interactive visualizations using Chart.js, real-time data processing, and personalized recommendations for students and educators.',
      tech: ['React', 'Node.js', 'Python', 'Flask', 'Machine Learning', 'Chart.js', 'MongoDB'],
      github: 'https://github.com/rehanxt5/ai-powered-student-insights',
      demo: '#',
      image: '🎓',
      color: 'from-blue-500 to-cyan-500',
      highlight: true,
      features: [
        'Linear Regression & Random Forest models',
        'Trained on 10,000+ student records',
        'Interactive data visualizations',
        'Real-time performance predictions',
        'Personalized insights dashboard'
      ]
    },
    {
      title: 'Bike Sharing Analysis',
      tagline: 'Data-Driven Usage Behavior Study',
      description: 'Comprehensive exploratory data analysis of bike-sharing patterns to uncover usage trends and insights.',
      fullDescription: 'A detailed data analysis project exploring bike-sharing usage patterns across different demographics, weather conditions, and time periods. Used Python, Pandas, and Matplotlib to clean, analyze, and visualize large datasets, revealing key insights about user behavior and peak usage times.',
      tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
      github: 'https://github.com/Omiii-215/Bike-Sharing-Usage-Behavior',
      demo: '#',
      image: '🚴',
      color: 'from-green-500 to-emerald-500',
      highlight: false,
      features: [
        'Exploratory Data Analysis (EDA)',
        'Statistical insights & trends',
        'Weather impact analysis',
        'User behavior patterns',
        'Interactive visualizations'
      ]
    },
    {
      title: 'Oppia Light/Dark Mode',
      tagline: 'Theme Switcher Implementation',
      description: 'Built a light/dark mode theme switcher locally for Oppia-inspired education platform interface.',
      fullDescription: 'Developed a comprehensive light/dark mode toggle feature using Angular and TypeScript. Created a seamless theme switching experience with accessibility standards and consistent styling. This was a local implementation exploring theme management in Angular applications.',
      tech: ['Angular', 'TypeScript', 'SCSS', 'HTML', 'Git'],
      github: 'https://github.com/sahanaxzy/oppia',
      demo: '#',
      image: '🌓',
      color: 'from-purple-500 to-pink-500',
      highlight: false,
      features: [
        'Theme switcher implementation',
        'Angular component architecture',
        'Accessibility compliance',
        'Cross-platform testing',
        'Local development project'
      ]
    },
    {
      title: 'Khel Connect',
      tagline: 'Sports Community Platform',
      description: 'A platform connecting sports enthusiasts, organizing events, and building local sports communities.',
      fullDescription: 'Khel Connect is a community-driven platform designed to bring sports enthusiasts together. Features include event creation and management, player matchmaking, venue booking, and real-time chat. Built with a focus on user experience and community engagement.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      github: 'https://github.com/Omiii-215/Khel-Connect',
      demo: '#',
      image: '⚽',
      color: 'from-orange-500 to-red-500',
      highlight: false,
      features: [
        'Event creation & management',
        'Player matchmaking system',
        'Real-time chat functionality',
        'Venue booking integration',
        'Community leaderboards'
      ]
    },
    {
      title: 'GitHub Analyzer',
      tagline: 'Profile Insights Tool',
      description: 'Analyze GitHub profiles to visualize contributions, activity patterns, and repository statistics.',
      fullDescription: 'A comprehensive GitHub analytics tool that fetches and visualizes user data from the GitHub API. Displays contribution graphs, language statistics, repository insights, and activity trends. Helps developers understand their coding patterns and showcase their work.',
      tech: ['React', 'GitHub API', 'Chart.js', 'Tailwind CSS', 'Axios'],
      github: 'https://github.com/lavanyayadawad30-lab/github-analyzer',
      demo: '#',
      image: '📊',
      color: 'from-indigo-500 to-purple-500',
      highlight: false,
      features: [
        'GitHub API integration',
        'Contribution visualizations',
        'Language statistics',
        'Repository insights',
        'Activity trend analysis'
      ]
    }
  ]

  return (
    <section id="projects" className="relative py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-center text-gray-600 mb-16">
            Building solutions that matter — from data insights to real-world applications
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group"
              >
                <div className={`bg-white/80 backdrop-blur-sm border border-gray-200 p-6 rounded-2xl h-full flex flex-col cursor-pointer transition-all hover:scale-105 hover:shadow-xl ${
                  project.highlight ? 'ring-2 ring-indigo-500 shadow-lg' : 'shadow-md'
                }`}
                onClick={() => setSelectedProject(project)}
                >
                  {project.highlight && (
                    <div className="absolute -top-3 -right-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                      <Sparkles size={14} className="mr-1" />
                      Highlight
                    </div>
                  )}

                  <div className={`text-6xl mb-4 bg-gradient-to-r ${project.color} bg-clip-text`}>
                    {project.image}
                  </div>

                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-indigo-500 mb-3">{project.tagline}</p>
                  <p className="text-gray-600 mb-4 flex-grow">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-200 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-3 py-1 bg-gray-200 rounded-full text-xs font-medium">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <Github size={16} className="mr-2" />
                      Code
                    </a>
                    {project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`flex items-center px-4 py-2 bg-gradient-to-r ${project.color} text-white rounded-lg hover:opacity-90 transition-opacity`}
                      >
                        <ExternalLink size={16} className="mr-2" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="text-6xl mb-4">{selectedProject.image}</div>
                <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
                <p className="text-indigo-500">{selectedProject.tagline}</p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {selectedProject.fullDescription}
            </p>

            <div className="mb-6">
              <h4 className="text-xl font-bold mb-3">Key Features</h4>
              <ul className="space-y-2">
                {selectedProject.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-indigo-500 mr-2">✓</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-xl font-bold mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tech, i) => (
                  <span
                    key={i}
                    className={`px-4 py-2 bg-gradient-to-r ${selectedProject.color} text-white rounded-lg font-medium`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-4">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Github size={20} className="mr-2" />
                View on GitHub
              </a>
              {selectedProject.demo !== '#' && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center px-6 py-3 bg-gradient-to-r ${selectedProject.color} text-white rounded-lg hover:opacity-90 transition-opacity`}
                >
                  <ExternalLink size={20} className="mr-2" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Projects
