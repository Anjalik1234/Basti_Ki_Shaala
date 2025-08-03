# Basti Ki Shaala - Internship & Volunteer Management System

A full-stack web application for managing internship and volunteer applications for Basti Ki Shaala, an educational initiative.

## 🚀 Features

### User Registration
- 📝 Multi-step registration form for interns and volunteers
- 🔒 Form validation with real-time feedback
- 📱 Mobile-responsive design for all screen sizes
- ✨ Modern UI with smooth animations and transitions

### Admin Dashboard
- 📊 Overview of all applicants
- 🔍 Search functionality to find specific applicants
- 🏷️ Filter applicants by role (Intern/Volunteer)
- 📱 Responsive card-based layout
- ⏳ Loading states and error handling

### Technical Features
- ⚛️ **Frontend**: React.js with functional components and hooks
- 🎨 **Styling**: CSS Modules for component-specific styles
- 🔄 **State Management**: React Context API
- 🌐 **Routing**: React Router for seamless navigation
- 📱 **Responsive Design**: Mobile-first approach
- 🎭 **UI/UX**: Modern, clean interface with smooth animations

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- CSS3 (with CSS Variables)
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose ODM
- CORS for cross-origin requests
- dotenv for environment variables

## 📂 Project Structure

```
basti-ki-shaala/
├── frontend/               # React frontend
│   ├── public/            # Static files
│   └── src/               # Source code
│       ├── components/    # Reusable components
│       ├── pages/         # Page components
│       ├── styles/        # CSS Modules
│       ├── App.js         # Main App component
│       └── index.js       # Entry point
├── backend/               # Node.js backend
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── server.js         # Express server
│   └── package.json      # Backend dependencies
└── .env                  # Environment variables
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd basti-ki-shaala
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Update with your MongoDB URI
   npm start
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🌟 Key Components

### Frontend
- **Home Page**: Welcome screen with call-to-action buttons
- **Registration Form**: Multi-step form with validation
- **Admin Dashboard**: View and manage all applications
- **Navigation**: Responsive navbar with smooth transitions

### Backend
- **RESTful API**: CRUD operations for applications
- **MongoDB Integration**: Data persistence
- **CORS**: Secure cross-origin requests
- **Environment Configuration**: Easy setup with .env


## 🙏 Acknowledgments

- Built with ❤️ for Basti Ki Shaala
- Special thanks to all contributors and supporters

---

<div align="center">
  Made with React & Node.js
</div>
