import React from 'react'
import spiderMan from '../assets/spider-man.jpg'
import LeftSection from './LeftSection'
import RightSection from './RightSection'

const Hero = () => {
  return (
    <div
      className="flex items-center justify-between h-165 w-full"
    >
      <div className='w-1/2'>
        <LeftSection />
      </div>
      <div className='w-1/2'>
        <RightSection />
      </div>
    </div>
  )
}

export default Hero