import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Background from './components/Background'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'

const App = () => {
  return (
    <div>
      <Background />
      <Navbar />
      <Hero />
      <About/>
      <Skills/>
      <Projects/>
    </div >
  )
}

export default App
