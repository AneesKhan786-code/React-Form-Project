import React, { useState } from 'react'

const TeacherForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    subjects: "",
    bio: "",
    imageUrl: "",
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

    if (!formData.subjects.trim()) {
      newErrors.subjects = "Subjects are required"
    }

    if (!formData.bio.trim()) {
      newErrors.bio = "Bio is required"
    } else if (formData.bio.trim().length < 20) {
      newErrors.bio = "Bio must be at least 20 characters"
    }

    // Image URL is optional, but if provided, should be valid
    if (formData.imageUrl.trim() && !/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(formData.imageUrl)) {
      newErrors.imageUrl = "Please enter a valid image URL"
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
        subjects: "",
        bio: "",
        imageUrl: "",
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
      <h3 className="text-xl font-bold mb-6 text-primary">Add New Teacher</h3>

      {submitted && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md flex items-center gap-2 success-check">
          <span className="text-green-600 text-lg">✓</span>
          <p className="text-sm text-green-700">Teacher added successfully!</p>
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
          <label className="block text-sm font-medium mb-1">Subjects Taught</label>
          <input
            type="text"
            name="subjects"
            value={formData.subjects}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
              errors.subjects ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
            placeholder="e.g., Mathematics, Physics, Chemistry"
          />
          {errors.subjects && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.subjects}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Teaching Philosophy/Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors resize-none ${
              errors.bio ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
            placeholder="Brief description of teaching philosophy and experience..."
          />
          {errors.bio && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.bio}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="block text-sm font-medium mb-1">Profile Image URL (Optional)</label>
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${
              errors.imageUrl ? "border-destructive focus:ring-destructive" : "border-input focus:ring-primary"
            }`}
            placeholder="https://example.com/teacher-photo.jpg"
          />
          {errors.imageUrl && (
            <div className="flex items-center gap-1 text-destructive text-sm mt-1">
              <span>⚠</span>
              {errors.imageUrl}
            </div>
          )}
        </div>

        <button 
          type="submit" 
          className="btn-primary w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
        >
          Add Teacher
        </button>
      </form>
    </div>
  )
}

export default TeacherForm
