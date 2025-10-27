import React from 'react'
import AdmissionForm from './AdmissionForm'
import AdmissionTable from './AdmissionTable'

const AdmissionSection = ({ students, onAddStudent, onUpdateStudent, onDeleteStudent }) => {
  return (
    <section id="admissions" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title mb-12 text-center">Student Admission</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <AdmissionForm onSubmit={onAddStudent} />
          </div>
          <div className="md:col-span-2">
            <AdmissionTable 
              students={students} 
              onUpdate={onUpdateStudent} 
              onDelete={onDeleteStudent} 
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdmissionSection
