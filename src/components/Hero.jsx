import React from 'react'
import {motion} from 'framer-motion'
import {assets} from '../assets/assets'


const Hero = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once: true}}
    id='home'
    className='min-h-screen flex item-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
    >
      <div className='container flex flex-col mx-auto px-6 md:flex-row items-center justify-between'>
        {/* This is left side content */}
        <div className='md:w-1/2 mb-10 md:mb-0 text-center md:text-left'>
          <h1 className='text-4xl md:text-5xl font-bold leading-tight mb-6 text-white'>
            Hi, I'm <span className='text-blue-400'>Vikas Prasad Koiri</span>
          </h1>
          <h2 className='text-2xl md:text-2xl font-semibold mb-6 typewriter'>Full Stack Developer</h2>
          <p className='text-lg md:text-sm mb-6 text-gray-300'>
            A Passionate Frontend Developer Crafting Engaging Web Experiences
          </p>
          <div className='flex space-x-4'>
            <a href="#projects" className='px-6 py-3 bg-blue-600 rounded-lg font-medium hover:bg-blue-500 transition duration-300'>View Work</a>
            <a href="#contacts" className='px-6 py-3 border border-blue-700 rounded-lg font-medium hover:bg-blue-300/20 transition duration-300'>Contact Me</a>
          </div>
        </div>

        {/* This is right side container for image */}
        <div className='md:w-1/2 mt-5 flex justify-center'>
          <div className='relative w-64 h-64 md:w-80 md:h-80'>
              <div className='absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-gray  opacity-70'>
                <motion.img src={assets.profileImg} alt="vikaskumar" 
                 className="relative z-10 w-full h-full object-cover rounded-full"
                  // initial={{ scale: 0.8, opacity: 0 }}
                  animate={{y: [0, -20, 0], opacity: 1, scale: 1 }}
                  transition={{ duration: 4, repeat: Infinity, repeatType:"loop", ease:"easeInOut" }}
                />
              </div>
          </div>
        </div>
      </div>

    </motion.div>
  )
}

export default Hero