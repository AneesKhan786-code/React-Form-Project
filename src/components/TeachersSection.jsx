import React from 'react'
import TeacherForm from './TeacherForm'
import TeacherTable from './TeacherTable'

const TeachersSection = ({ teachers, onAddTeacher, onUpdateTeacher, onDeleteTeacher }) => {
  return (
    <section id="teachers" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title mb-12 text-center">Our Faculty</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Meet our dedicated team of educators who are committed to providing quality education and inspiring students to reach their full potential.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <TeacherForm onSubmit={onAddTeacher} />
          </div>
          <div className="lg:col-span-3">
            <TeacherTable 
              teachers={teachers} 
              onUpdate={onUpdateTeacher} 
              onDelete={onDeleteTeacher} 
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default TeachersSection
