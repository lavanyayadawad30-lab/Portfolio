import { motion } from 'framer-motion'
import { Mail, Github, Linkedin } from 'lucide-react'

const Contact = () => {
  const contactLinks = [
    {
      icon: <Github size={32} />,
      title: 'GitHub',
      handle: '@lavanyayadawad30-lab',
      link: 'https://github.com/lavanyayadawad30-lab',
      color: 'from-gray-700 to-gray-900'
    },
    {
      icon: <Linkedin size={32} />,
      title: 'LinkedIn',
      handle: 'Lavanya Yadawad',
      link: 'https://www.linkedin.com/in/lavanya-yadawad',
      color: 'from-blue-600 to-blue-800'
    },
    {
      icon: <Mail size={32} />,
      title: 'Email',
      handle: 'lavanyamyadawad@gmail.com',
      link: 'mailto:lavanyamyadawad@gmail.com',
      color: 'from-red-500 to-pink-600'
    }
  ]

  return (
    <section id="contact" className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Let's <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Open to internships, collaborations, and real-world opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/80 backdrop-blur-sm border border-gray-200 p-6 rounded-2xl text-center group cursor-pointer shadow-md hover:shadow-xl transition-all"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${contact.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                  {contact.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{contact.title}</h3>
                <p className="text-gray-600 text-sm break-all">
                  {contact.handle}
                </p>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <p className="text-gray-500 text-sm">
              Currently based in India 🇮🇳 | Open to remote opportunities
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
