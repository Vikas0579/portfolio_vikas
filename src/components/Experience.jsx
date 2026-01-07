import React from 'react'
import { motion } from 'framer-motion'
import { workData } from '../assets/assets'

const Experience = () => {
  return (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.2 }}
        id='experience'
        className='py-20 bg-dark-100'
        >
          <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
             Work <span className='text-blue-500'>Experience</span>
            </h2>
            <p className='text-lg text-gray-400 text-center mb-16 max-w-2xl mx-auto'>My Professional journey so far</p>

            <div className='mx-auto max-w-3xl'>
              <div className='space-y-12'>
              {
                workData.map((work,index)=>(
                  <div key={index} className="relative pl-12 before:content-[''] before:absolute
before:left-0 before:top-0 before:w-[2px] before:h-full before:bg-blue-500
cursor-pointer hover:-translate-y-2 transition-all duration-300">

                  {/* timeline */}
                  <div className='absolute left-[-0.5rem] top-0 w-6 h-6 rounded-full bg-blue-500'>
                    
                  </div>

                  {/* boxes */}
                  <div className='bg-dark-300 p-6 rounded-2xl'>
                    <div className='flex justify-between items-start mb-2'>
                      <h3 className='text-xl font-semibold'>{work.role}</h3>
                      <span className='py-1 px-2 bg-blue-500 text-blue-100 rounded-full text-sm md:text-sm'>{work.duration}</span>
                    </div>
                    <p className='text-xl font-semibold text-gray-400 mb-3'>{work.company}</p>
                    <p className='text-sm text-gray-200'>{work.description}</p>
                  </div>
                  </div>

                ))
              }
              </div>
            </div>
          </div>
    </motion.div>
  )
}

export default Experience