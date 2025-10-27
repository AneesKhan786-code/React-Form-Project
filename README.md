# Elite Academy School Management System

A modern, responsive school management system built with React and Tailwind CSS.

## Features

- **Student Admission System** - Complete CRUD operations for student applications
- **Faculty Management** - Teacher profiles with subjects and bio
- **Vision Statement** - School values and educational pillars
- **Responsive Design** - Works perfectly on all devices
- **Beautiful Animations** - Smooth transitions and hover effects
- **Form Validation** - Real-time error handling
- **Search Functionality** - Filter students and teachers

## Technology Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **JavaScript/JSX** - Clean, simple code

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── main.jsx              # React entry point
├── App.jsx               # Main application component
├── index.css             # Global styles and animations
└── components/
    ├── Navbar.jsx        # Navigation component
    ├── HeroSection.jsx   # Hero section with animations
    ├── VisionSection.jsx  # Vision and values
    ├── AdmissionSection.jsx # Student admission wrapper
    ├── AdmissionForm.jsx  # Student application form
    ├── AdmissionTable.jsx # Student data table
    ├── TeachersSection.jsx # Faculty management wrapper
    ├── TeacherForm.jsx    # Teacher addition form
    ├── TeacherTable.jsx   # Teacher cards display
    └── Footer.jsx        # Footer component
```

## Features Overview

### Student Admission
- Add new student applications
- Edit existing student information
- Delete student records
- Search and filter students
- Form validation with error messages

### Faculty Management
- Add new teachers with subjects and bio
- Edit teacher information
- Delete teacher records
- Search teachers by name or subjects
- Beautiful card-based layout

### Design Features
- Responsive design for all screen sizes
- Smooth animations and transitions
- Professional color scheme
- Interactive hover effects
- Mobile-friendly interface

## Build for Production

```bash
npm run build
```

This will create a `dist` folder with optimized production files.

## License

This project is created for educational purposes.
