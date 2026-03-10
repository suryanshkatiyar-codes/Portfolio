import React from 'react'
import TiltedCard from './TiltedCard';

const About = () => {
  return (
    <div>
      <div className='text-4xl font-bold ml-10 mb-10'>About</div>
      <div className='h-120 w-full flex justify-between items-center gap-10 mb-30 p-10 overflow-hidden'>
        <div className='flex flex-col text-3xl font-medium gap-2'>
          <div>Hola</div>
          <div>The name is Suryansh</div>
          <div>I'm a MERN Stack developer</div>
          <div>I make full stack projects very quickly</div>
          <div>I make cool looking optimized websites using React</div>
        </div>
        <div className='h-120 w-1/3 bg-white rounded-2xl'>
          <TiltedCard
            imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
            altText="Kendrick Lamar - GNX Album Cover"
            captionText="Kendrick Lamar - GNX"
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={12}
            scaleOnHover={1.05}
            showMobileWarning={false}
            showTooltip
            displayOverlayContent
            overlayContent={
              <p className="tilted-card-demo-text">
                Kendrick Lamar - GNX
              </p>
            }
          />

        </div>
      </div>
    </div>
  )
}

export default About
