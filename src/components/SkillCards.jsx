import React from 'react'
import { motion } from 'framer-motion'

const SkillCards = (props) => {
  return (
    <motion.div
      className='bg-white rounded-2xl h-70 w-55 flex flex-col gap-8 p-4'
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={props.isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.92 }}
      transition={{ duration: 0.5, delay: props.index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -8,
        scale: 1.03,
        boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
        transition: { duration: 0.25 },
      }}
      whileTap={{ scale: 0.97 }}
    >
      <div className='flex items-center justify-between'>
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={props.isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -30 }}
          transition={{ duration: 0.4, delay: props.index * 0.12 + 0.2, type: 'spring', stiffness: 200 }}
        >
          <props.skill.icon color={props.skill.color} size={24} />
        </motion.div>

        <motion.div
          className='font-bold'
          initial={{ opacity: 0, x: 10 }}
          animate={props.isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
          transition={{ duration: 0.35, delay: props.index * 0.12 + 0.25 }}
        >
          {props.skill.name}
        </motion.div>
      </div>

      <motion.div
        className='font-medium text-xm'
        initial={{ opacity: 0 }}
        animate={props.isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: props.index * 0.12 + 0.35 }}
      >
        {props.skill.description}
      </motion.div>

      <motion.div
        className='font-bold mt-auto border-t pt-2 border-gray-400'
        initial={{ opacity: 0, y: 8 }}
        animate={props.isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.35, delay: props.index * 0.12 + 0.45 }}
      >
        {props.skill.category}
      </motion.div>
    </motion.div>
  )
}

export default SkillCards