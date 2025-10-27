import React, { useState } from 'react'

const AdmissionTable = ({ students, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  const startEdit = (student) => {
    setEditingId(student.id)
    setEditData({
      fullName: student.fullName,
      dateOfBirth: student.dateOfBirth,
      email: student.email,
      contactNumber: student.contactNumber,
      gradeLevel: student.gradeLevel,
    })
  }

  const saveEdit = (id) => {
    if (editData) {
      onUpdate(id, editData)
      setEditingId(null)
      setEditData(null)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditData(null)
  }

  const filteredStudents = students.filter(
    (student) =>
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (students.length === 0) {
    return (
      <div className="animate-card bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm p-8 text-center">
        <p className="text-muted-foreground">No applications yet. Submit the form to add students.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <span className="px-3 py-2 bg-muted rounded-md text-sm text-muted-foreground">
          {filteredStudents.length} of {students.length}
        </span>
      </div>

      <div className="animate-card bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold hidden sm:table-cell">Email</th>
                <th className="px-4 py-3 text-left text-sm font-semibold hidden md:table-cell">Grade</th>
                <th className="px-4 py-3 text-left text-sm font-semibold hidden lg:table-cell">Applied Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStudents.map((student, index) => (
                <tr 
                  key={student.id} 
                  className="table-row hover:bg-muted/50 transition-colors" 
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {editingId === student.id && editData ? (
                    <>
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          value={editData.fullName}
                          onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                          className="w-full px-2 py-1 border border-input rounded text-sm"
                        />
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <input
                          type="email"
                          value={editData.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                          className="w-full px-2 py-1 border border-input rounded text-sm"
                        />
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <select
                          value={editData.gradeLevel}
                          onChange={(e) => setEditData({ ...editData, gradeLevel: e.target.value })}
                          className="w-full px-2 py-1 border border-input rounded text-sm"
                        >
                          <option>9th Grade</option>
                          <option>10th Grade</option>
                          <option>11th Grade</option>
                          <option>12th Grade</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell text-sm text-muted-foreground">
                        {student.appliedDate}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => saveEdit(student.id)}
                            className="px-2 py-1 text-sm font-medium text-green-600 hover:bg-green-100 rounded transition-colors"
                            title="Save"
                          >
                            ✓
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="px-2 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            title="Cancel"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 font-medium text-sm">{student.fullName}</td>
                      <td className="px-4 py-3 text-sm hidden sm:table-cell text-muted-foreground">{student.email}</td>
                      <td className="px-4 py-3 text-sm hidden md:table-cell">{student.gradeLevel}</td>
                      <td className="px-4 py-3 text-sm hidden lg:table-cell text-muted-foreground">
                        {student.appliedDate}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(student)}
                            className="px-2 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100 rounded transition-colors"
                            title="Edit"
                          >
                            ✎
                          </button>
                          <button
                            onClick={() => onDelete(student.id)}
                            className="px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-100 rounded transition-colors"
                            title="Delete"
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdmissionTable
