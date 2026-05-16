import React from 'react'


export const metadata = { 
    title: 'Contact - Cortexure Blogs',
    description: 'Get in touch with Cortexure Blogs.',
    keywords: ['Contact', 'Cortexure', 'Blogs', 'Next.js'],
    icons: {
      icon: '/favicon.ico'
    }
}

const contact = () => {
  return (
    <div>
        <div className="flex flex-col items-center justify-center py-15">
      <h1 className="text-4xl font-bold mb-4">Contact</h1>
      <p className="text-lg text-center max-w-2xl">
        Welcome to our Contact page! We are dedicated to providing the best content and resources for our users. Our team works tirelessly to ensure that we deliver high-quality information and services. Thank you for being a part of our community!
      </p>
      </div>
    </div>
  )
}

export default contact