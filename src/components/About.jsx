import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'

const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-4 text-white text-center">
          About <span className="text-blue-500">Me</span>
        </h2>
        <p className="text-gray-200 text-center max-w-2xl mx-auto mb-12">
          Get to know more about my skills and experience.
        </p>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2 rounded-2xl overflow-hidden"
          >
            <img
              src={assets.profileImg}
              alt="Vikas Prasad Koiri"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right: My Journey */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6 text-white">
                My Journey
              </h3>
              <p className="text-gray-300 mb-6">
                My journey began with a passion for technology and a desire to create meaningful digital experiences. Over the years, I've honed my skills in web development, focusing on React and modern JavaScript frameworks.
              </p>
              <p className="text-gray-300">
                Through continuous learning and hands-on projects, I've developed a strong foundation in building responsive and user-friendly applications. My goal is to leverage my expertise to contribute to innovative projects and collaborate with like-minded professionals.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {
                    aboutInfo.map((data, index) => (
                        <div key={index} className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'>
                                <div className='text-blue-500 text-4xl'>
                                    <data.icon/>
                                </div>
                                <h3 className='text-xl font-semibold mb-4'>{data.title}</h3>
                                <p className='text-gray-400'>{data.description}</p>
                        </div>
                    ))
                }
                
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}

export default About
