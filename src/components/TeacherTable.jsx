import React, { useState } from 'react'

const TeacherTable = ({ teachers, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  const startEdit = (teacher) => {
    setEditingId(teacher.id)
    setEditData({
      fullName: teacher.fullName,
      subjects: teacher.subjects,
      bio: teacher.bio,
      imageUrl: teacher.imageUrl,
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

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.subjects.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (teachers.length === 0) {
    return (
      <div className="animate-card bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm p-8 text-center">
        <p className="text-muted-foreground">No teachers added yet. Use the form to add teachers.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search by name or subjects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <span className="px-3 py-2 bg-muted rounded-md text-sm text-muted-foreground">
          {filteredTeachers.length} of {teachers.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher, index) => (
          <div 
            key={teacher.id} 
            className="teacher-card bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm p-6" 
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {editingId === teacher.id && editData ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    value={editData.fullName}
                    onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                    className="w-full px-2 py-1 border border-input rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subjects</label>
                  <input
                    type="text"
                    value={editData.subjects}
                    onChange={(e) => setEditData({ ...editData, subjects: e.target.value })}
                    className="w-full px-2 py-1 border border-input rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bio</label>
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    rows={3}
                    className="w-full px-2 py-1 border border-input rounded text-sm resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <input
                    type="url"
                    value={editData.imageUrl}
                    onChange={(e) => setEditData({ ...editData, imageUrl: e.target.value })}
                    className="w-full px-2 py-1 border border-input rounded text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(teacher.id)}
                    className="px-3 py-1 text-sm font-medium text-green-600 hover:bg-green-100 rounded transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    {teacher.imageUrl ? (
                      <img
                        src={teacher.imageUrl}
                        alt={teacher.fullName}
                        className="w-16 h-16 rounded-full object-cover border-2 border-border"
                        onError={(e) => {
                          const target = e.target
                          target.style.display = 'none'
                          target.nextElementSibling?.classList.remove('hidden')
                        }}
                      />
                    ) : null}
                    <div className={`w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg ${teacher.imageUrl ? 'hidden' : ''}`}>
                      {teacher.fullName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-primary mb-1">{teacher.fullName}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{teacher.subjects}</p>
                    <p className="text-sm text-muted-foreground">{teacher.bio}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Added: {teacher.addedDate}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(teacher)}
                      className="px-2 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100 rounded transition-colors"
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => onDelete(teacher.id)}
                      className="px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-100 rounded transition-colors"
                      title="Delete"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default TeacherTable
