import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Background from './components/Background'

function App() {
  return (
    <div className="relative min-h-screen bg-gray-50 text-gray-900">
      <Background />
      <Navbar />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </motion.div>
      
      <footer className="relative z-10 text-center py-8 text-sm text-gray-600">
        <p>© 2026 Lavanya M. Yadawad. Built with React, Tailwind & Framer Motion</p>
      </footer>
    </div>
  )
}

export default App
