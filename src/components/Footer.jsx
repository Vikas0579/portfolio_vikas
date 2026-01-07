import React from 'react'

const Footer = () => {
  return (
    <div className="bg-dark-200 py-6">
        <div className='container mx-auto px-6 text-center'>
            <p className='text-gray-400'>&copy; {new Date().getFullYear()} Vikas Prasad Koiri. All rights reserved.</p>
        </div>
    </div>
  )
}

export default Footer