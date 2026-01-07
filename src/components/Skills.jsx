import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../assets/assets'

const Skills = () => {
  return (
    <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: 'easeOut' }}
    viewport={{ once: false, amount: 0.2 }}
    id='skills'
    className='bg-dark-100 py-20'
    >
        <div className='container mx-auto px-6'>
        <h2 className='text-4xl text-center mb-5 font-bold'>My <span className='text-blue-500'> Skills</span></h2>
        <p className='text-gray-300 text-center max-w-2xl mx-auto mb-12'>
          Here are some of the technical skills and technologies I have worked with:
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
            {
                skills.map((skill,index)=>(
                    <div key={index} className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer'>
                        <div>
                            <skill.icon className='text-4xl text-blue-500 mb-4'/>
                            <h3 className='text-2xl font-semibold mb-2'>{skill.title}</h3>
                        </div>
                            <p className='text-gray-300 mb-4'>{skill.description}</p>
                            <div>
                                {skill.tags.map((tag)=>(
                                    <span key={tag} className='inline-block bg-dark-200 text-gray-300 text-sm px-3 py-1 rounded-full mr-2 mb-2'>#{tag}</span>
                                ))}
                            </div>
                    </div>
                ))
            }

        </div>
        </div>

    </motion.div>
  )
}

export default Skills