import React from 'react'
import spiderMan from '../assets/spider-man.jpg'

const RightSection = () => {
  return (
    <div className='flex justify-center items-center'>
      <div className='bg-red-400 w-100 h-120 -mt-8 rounded-2xl border-2 border-black overflow-hidden'>
        <img src={spiderMan} alt='Spider-Man' className='w-full h-full object-cover' />
      </div>
    </div>
  )
}

export default RightSection