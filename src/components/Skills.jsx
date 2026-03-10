import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import skill from '../data/skills'
import SkillCards from './SkillCards'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { amount: 'some' })

  return (
    <div className='h-200'>
      <motion.div
        className='text-4xl font-bold ml-10'
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Skills
      </motion.div>
      <div ref={ref} className='flex items-center gap-5 flex-wrap p-10'>
        {skill.map((element, index) => (
          <SkillCards key={element.id} skill={element} index={index} isInView={isInView} />
        ))}
      </div>
    </div>
  )
}

export default Skills