import React from 'react'

const VisionSection = () => {
  const values = [
    {
      title: "Excellence",
      description: "Pursuing the highest standards in all endeavors",
      icon: "⭐",
    },
    {
      title: "Integrity",
      description: "Building character through honesty and ethics",
      icon: "🛡️",
    },
    {
      title: "Innovation",
      description: "Embracing modern teaching methods and technology",
      icon: "💡",
    },
  ]

  const pillars = [
    { title: "Academic Excellence", description: "Rigorous curriculum with focus on critical thinking" },
    { title: "Character Development", description: "Holistic growth through values and ethics" },
    { title: "Community Service", description: "Instilling responsibility and social awareness" },
  ]

  return (
    <section id="vision" className="py-16 md:py-24 bg-gradient-to-b from-white to-muted/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Vision Statement */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Our Vision</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8"></div>
          <p className="section-subtitle text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto text-balance">
            At <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse">Elite Academy</span>, we envision a community of learners who are <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500">intellectually curious</span>, <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">morally upright</span>, and
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500"> socially responsible</span>. We strive to nurture young minds to become leaders of tomorrow, equipped with
            knowledge, skills, and values to make a positive impact on society.
          </p>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="vision-card p-6 bg-white rounded-lg border border-border hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="font-bold text-lg mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{value.title}</h4>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pillars of Education */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-12">Our Educational Pillars</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="relative">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{pillar.title}</h4>
                    <p className="text-muted-foreground">{pillar.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisionSection
