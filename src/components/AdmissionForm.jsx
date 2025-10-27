import React, { useState } from 'react'

const AdmissionForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",
    email: "",
    contactNumber: "",
    gradeLevel: "9th Grade",
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required"
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters"
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required"
    } else {
      const age = new Date().getFullYear() - new Date(formData.dateOfBirth).getFullYear()
      if (age < 13) {
        newErrors.dateOfBirth = "Student must be at least 13 years old"
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required"
    } else if (!/^[\d\s\-+$$$$]{10,}$/.test(formData.contactNumber.replace(/\s/g, ""))) {
      newErrors.contactNumber = "Please enter a valid contact number"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
      setFormData({
        fullName: "",
        dateOfBirth: "",
        email: "",
        contactNumber: "",
        gradeLevel: "9th Grade",
      })
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <div className="animate-card form-container text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm p-6 sticky top-24">
      <h3 className="text-xl font-bold mb-6 text-primary">Apply Now</h3>

      {submitted && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md flex items-center gap-2 success-check">
          <span className="text-green-600 text-lg">✓</span>
          <p className="text-sm text-green-700">Application submitted successfully!</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
              errors.fullName ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
            placeholder="Enter full name"
          />
          {errors.fullName && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.fullName}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
              errors.dateOfBirth ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
          />
          {errors.dateOfBirth && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.dateOfBirth}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
              errors.email ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
            placeholder="student@example.com"
          />
          {errors.email && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.email}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Contact Number</label>
          <input
            type="tel"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
              errors.contactNumber ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
            placeholder="+92-300-1234567"
          />
          {errors.contactNumber && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.contactNumber}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Grade Level</label>
          <select
            name="gradeLevel"
            value={formData.gradeLevel}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
          >
            <option>9th Grade</option>
            <option>10th Grade</option>
            <option>11th Grade</option>
            <option>12th Grade</option>
          </select>
        </div>

        <button 
          type="submit" 
          className="btn-primary w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
        >
          Submit Application
        </button>
      </form>
    </div>
  )
}

export default AdmissionForm
