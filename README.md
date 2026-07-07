# TeamFlow

## Project Overview

TeamFlow is a modern full-stack project management and team collaboration platform developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The application is designed to help software development teams efficiently manage projects, tasks, team members, notifications, and project progress through an intuitive and responsive interface.

The platform provides role-based authentication, project management, task tracking, dashboard analytics, Kanban board visualization, calendar scheduling, notifications, and profile management. It also supports secure JWT authentication, password recovery through email, theme customization, and interactive data visualization.

TeamFlow aims to simplify project planning and execution by allowing teams to organize their work, monitor progress, collaborate effectively, and improve overall productivity.

---

# Features Implemented

## Authentication & Security

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Role-Based Access Control
- Forgot Password
- Password Reset via Email
- Email Verification using OTP
- Change Password
- Secure Password Hashing using bcrypt
- User Logout

---

## Dashboard

- Dashboard Summary Cards
- Total Projects
- Total Tasks
- Completed Tasks
- Pending Tasks
- Interactive Charts
- Real-time Statistics

---

## Project Management

- Create Project
- Update Project
- Delete Project
- View Project Details
- Search Projects
- Project Status Management
- Project Priority Management

---

## Task Management

- Create Tasks
- Edit Tasks
- Delete Tasks
- View Task Details
- Assign Tasks
- Task Priority
- Task Status
- Due Date Management
- Search Tasks
- Task Filtering

---

## Kanban Board

- Drag and Drop Tasks
- Todo Column
- In Progress Column
- Review Column
- Done Column

---

## Calendar

- Monthly Calendar View
- Weekly View
- Daily View
- Agenda View
- Due Date Visualization

---

## Analytics

- Task Status Distribution
- Task Priority Charts
- Dashboard Statistics
- Project Overview

---

## Team Management

- Team Members List
- User Search
- User Profiles

---

## Notifications

- Notification List
- Task Related Notifications
- Read Notifications

---

## User Profile

- View Profile
- Update Profile
- Upload Profile Picture
- Remove Profile Picture

---

## Theme

- Dark Mode
- Light Mode
- Theme Persistence

---

## Search

- Global Search
- Project Search
- Task Search
- User Search

---

## Responsive UI

- Responsive design for Mobile, Tablet, and Desktop devices

---

# Tech Stack

## Frontend

- React.js
- Material UI
- React Router DOM
- Axios
- Recharts
- React Big Calendar
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- Nodemailer
- Multer
- Cloudinary

---

# Project Structure

```
TeamFlow
│
├── backend
│   ├── src
│   │   ├── config
│   │   │   ├── cloudinary.js
│   │   │   └── db.js
│   │   │
│   │   ├── controllers
│   │   │   ├── authController.js
│   │   │   ├── projectController.js
│   │   │   ├── taskController.js
│   │   │   ├── dashboardController.js
│   │   │   ├── notificationController.js
│   │   │   ├── commentController.js
│   │   │   ├── attachmentController.js
│   │   │   ├── activityController.js
│   │   │   ├── memberController.js
│   │   │   ├── profileController.js
│   │   │   ├── searchController.js
│   │   │   └── rcaController.js
│   │   │
│   │   ├── middleware
│   │   │   ├── authMiddleware.js
│   │   │   └── upload.js
│   │   │
│   │   ├── models
│   │   │   ├── User.js
│   │   │   ├── Project.js
│   │   │   ├── Task.js
│   │   │   ├── Notification.js
│   │   │   ├── Comment.js
│   │   │   ├── Attachment.js
│   │   │   ├── Activity.js
│   │   │   ├── Member.js
│   │   │   └── RCA.js
│   │   │
│   │   ├── routes
│   │   ├── utils
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   ├── styles
│   │   ├── theme
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore

```

---

# Setup Instructions

## Clone Repository

```bash
git clone https://github.com/RAMBABU001/TeamFlow.git
```

---

## Backend Setup

```bash
cd backend

npm install

npm run dev
```

Server runs on

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Application runs on

```
http://localhost:5173
```

---

# Environment Variables Required

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_app_password

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

---

# Assumptions Made During Implementation

- Users must register before accessing the application.
- JWT authentication is required for all protected routes.
- Passwords are securely hashed before storing in the database.
- Each project belongs to a single authenticated user.
- Tasks are associated with specific projects.
- Only authenticated users can create, update, or delete projects and tasks.
- Admin users have additional privileges compared to other roles.
- Email services are configured using Gmail SMTP for password reset and OTP verification.
- Internet connectivity is required for sending emails and uploading profile images.
- MongoDB Atlas is used as the primary database.
- Profile images are stored using Cloudinary.

---

# Known Limitations

- Real-time collaboration using WebSockets is not implemented.
- Multiple users cannot edit the same task simultaneously.
- Push notifications are not supported.
- Offline mode is not available.
- File attachment support is limited.
- Calendar currently displays task due dates only.
- Notification updates require page refresh in some scenarios.
- No automated unit or integration tests have been implemented.
- Docker containerization has not been configured.
- Deployment scripts for production environments are not included.

---

# Future Enhancements

- Real-Time Collaboration using Socket.io
- Live Notifications
- Video Meeting Integration
- File Sharing
- Team Chat
- Activity Logs
- AI Task Suggestions
- Mobile Application
- Docker Deployment
- CI/CD Pipeline
- Unit Testing
- Performance Optimization
- Role-based Permission Management
- Real-time Team Collaboration

---

## Author

**Ram Babu**

B.Tech in Information Technology

Full Stack Developer

GitHub: https://github.com/RAMBABU001
