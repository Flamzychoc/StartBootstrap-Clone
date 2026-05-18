import React from 'react'
import Button from './ui/Button';

const Hero = () => {
  return (
    <div>
      {/* HERO SECTION */}
            <section className="hero-section py-16 bg-linient-to-b from-gray-200 to-gray-100">
              <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
                <div>
                  <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
                    Bootstrap themes, templates, and UI tools to help you{' '}
                    <span className="text-red-600">start your next project!</span>
                  </h1>
      
                  <p className="text-lg text-gray-700 mb-2">
                    Start Bootstrap creates free, open source, MIT license Bootstrap{' '}
                    <strong>themes</strong>, <strong>templates</strong>, and{' '}
                    <strong>code snippets</strong>, plus <strong>premium UI products</strong>.
                  </p>
      
                  <Button className="mt-6 px-7 py-3 text-white font-semibold rounded shadow-lg bg-red-600 hover:bg-red-700 transition">
                    Browse Templates & Themes
                  </Button>
                </div>
      
                <div className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-lg hero-image-wrapper h-64">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
                      alt="Hero"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
      
              </div>
            </section>
    </div>
  )
}

export default Hero
