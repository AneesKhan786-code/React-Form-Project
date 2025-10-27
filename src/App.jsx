import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import VisionSection from './components/VisionSection'
import AdmissionSection from './components/AdmissionSection'
import TeachersSection from './components/TeachersSection'

function App() {
  const [students, setStudents] = useState([
    {
      id: "1",
      fullName: "Ahmed Hassan",
      dateOfBirth: "2010-05-15",
      email: "ahmed@example.com",
      contactNumber: "03001234567",
      gradeLevel: "9th Grade",
      appliedDate: "2025-10-20",
    },
    {
      id: "2",
      fullName: "Fatima Khan",
      dateOfBirth: "2009-08-22",
      email: "fatima@example.com",
      contactNumber: "03009876543",
      gradeLevel: "10th Grade",
      appliedDate: "2025-10-21",
    },
  ])

  const [teachers, setTeachers] = useState([
    {
      id: "1",
      fullName: "Dr. Sarah Ahmed",
      subjects: "Mathematics, Physics",
      bio: "Passionate educator with 15 years of experience in STEM education. Believes in making complex concepts accessible through practical examples and interactive learning.",
      imageUrl: "",
      addedDate: "2025-10-20",
    },
    {
      id: "2",
      fullName: "Prof. Muhammad Ali",
      subjects: "English Literature, Creative Writing",
      bio: "Award-winning author and educator dedicated to fostering creativity and critical thinking in students. Specializes in modern literature and poetry.",
      imageUrl: "",
      addedDate: "2025-10-21",
    },
    {
      id: "3",
      fullName: "Ms. Ayesha Khan",
      subjects: "Biology, Chemistry",
      bio: "Research scientist turned educator with expertise in molecular biology. Committed to inspiring the next generation of scientists through hands-on experiments.",
      imageUrl: "",
      addedDate: "2025-10-22",
    },
  ])

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now().toString(),
      appliedDate: new Date().toISOString().split("T")[0],
    }
    setStudents([...students, newStudent])
  }

  const updateStudent = (id, updatedStudent) => {
    setStudents(students.map((s) => (s.id === id ? { ...s, ...updatedStudent } : s)))
  }

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id))
  }

  const addTeacher = (teacher) => {
    const newTeacher = {
      ...teacher,
      id: Date.now().toString(),
      addedDate: new Date().toISOString().split("T")[0],
    }
    setTeachers([...teachers, newTeacher])
  }

  const updateTeacher = (id, updatedTeacher) => {
    setTeachers(teachers.map((t) => (t.id === id ? { ...t, ...updatedTeacher } : t)))
  }

  const deleteTeacher = (id) => {
    setTeachers(teachers.filter((t) => t.id !== id))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <VisionSection />
        <AdmissionSection 
          students={students}
          onAddStudent={addStudent}
          onUpdateStudent={updateStudent}
          onDeleteStudent={deleteStudent}
        />
        <TeachersSection 
          teachers={teachers}
          onAddTeacher={addTeacher}
          onUpdateTeacher={updateTeacher}
          onDeleteTeacher={deleteTeacher}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
