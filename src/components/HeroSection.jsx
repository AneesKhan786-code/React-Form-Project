import React from 'react'

const HeroSection = () => {
  return (
    <section id="home" className="hero-gradient text-white py-16 md:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-balance font-space">
            Elite Academy
          </h1>
          <p className="hero-subtitle text-lg md:text-xl text-white/90 text-balance mb-8">
            Excellence in Education, Excellence in Character
          </p>
          <div className="hero-buttons flex gap-4 justify-center">
            <a
              href="#admissions"
              className="btn-primary inline-block px-8 py-4 text-white font-semibold rounded-lg shadow-lg"
            >
              Student Admissions
            </a>
            <a
              href="#teachers"
              className="btn-secondary inline-block px-8 py-4 bg-white text-primary font-semibold rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-xl"
            >
              Meet Our Faculty
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
