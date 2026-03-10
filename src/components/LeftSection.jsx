import React from 'react'

const LeftSection = () => {
  return (
    <div className='flex flex-col gap-1 -mt-15 items-center justify-center'>
      <div
        className='text-6xl font-bold text-blue-600 opacity-0'
        style={{ animation: 'fadeInLeft 0.8s ease forwards 0.2s' }}
      >
        Sur<span className='text-red-500'>yansh</span>
      </div>
      <div
        className='text-6xl font-bold opacity-0'
        style={{ animation: 'fadeInLeft 0.8s ease forwards 0.4s' }}
      >
        Developer.
      </div>
      <div
        className='text-6xl font-bold opacity-0'
        style={{ animation: 'fadeInLeft 0.8s ease forwards 0.6s' }}
      >
        Designer.
      </div>
      <div
        className='text-6xl font-bold opacity-0'
        style={{ animation: 'fadeInLeft 0.8s ease forwards 0.8s' }}
      >
        Problem Solver.
      </div>

      <style>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  )
}

export default LeftSection