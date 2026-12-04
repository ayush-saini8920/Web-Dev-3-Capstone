# StudyNest — Student Planner Web Application

A full-stack student planner web application built using React, Node.js, Express.js and MongoDB. It helps students organize their academic tasks, manage daily activities and track their progress in one place.

## A. Problem Statement

Students have to manage different academic activities such as assignments, homework, projects, exams and deadlines. Managing all these activities separately can become confusing and students may sometimes forget important tasks.

Many students find it difficult to organize their daily work and keep track of completed and pending activities.

StudyNest aims to solve this problem by providing a single platform where students can manage their academic tasks in an organized way.

**Target Users:** Students who want to manage their daily academic activities, assignments and tasks.

## B. Proposed Solution & Technology Stack

### Features Implemented

- User registration and login system.
- JWT-based user authentication.
- Secure password storage using password hashing.
- Student dashboard to view task information and progress.
- Add new academic tasks.
- View, update and delete tasks.
- Search and filter tasks.
- Sort and organize tasks.
- Task statistics to track progress.
- Backend API for handling user and task information.
- MongoDB database for storing application data.
- React-based responsive user interface.
- Backend validation and error handling.

### Technologies Used

| Technology | Use |
|---|---|
| HTML | Structure of the web application |
| CSS | Styling and designing the interface |
| JavaScript | Application logic and interactivity |
| React.js | Building the frontend user interface |
| Vite | Frontend development server and build tool |
| Node.js | Running the backend |
| Express.js | Creating backend APIs and routes |
| MongoDB | Storing user and task information |
| Mongoose | Managing MongoDB data and schemas |
| JWT | User authentication |
| bcryptjs | Password hashing |
| dotenv | Managing environment variables |
| Postman | Testing backend APIs |
| VS Code | Code editor |

## C. How to Run the Project

### Prerequisites

- Node.js and npm installed.
- MongoDB installed and running locally, or a MongoDB Atlas database.
- Git installed.
- VS Code recommended.

### Clone the Repository

Replace the repository URL with your GitHub repository URL.

```bash
git clone https://github.com/ayush-saini8920/Web-Dev-3-Capstone.git
cd Web-Dev-3-Capstone
```

### Configure and Start Backend

Open the terminal and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
PORT=5002
MONGODB_URI=mongodb://127.0.0.1:27017/studynest_db

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
```

Start the backend server:

```bash
npm run dev
```

The backend will run on:

`http://localhost:5002`

### Configure and Start Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will usually run on:

`http://localhost:5173`

Open the URL in your browser to use StudyNest.

**Note:** Keep MongoDB, the backend and the frontend running while using the application. Do not upload your actual `.env` file to GitHub. Only upload `.env.example` with placeholder values.

## D. User Roles

| User | Permissions |
|---|---|
| Visitor | Open the application and access the registration and login pages |
| Registered Student | Create an account, log in, manage personal tasks and view task progress |

Each registered student can manage their own academic tasks through the application.

## E. Main Application Functionalities

### 1. User Registration

New students can create an account by entering their name, email and password.

### 2. User Login

Registered students can log in using their email and password.

### 3. Dashboard

The dashboard provides an overview of student tasks and their progress.

### 4. Task Management

Students can add new tasks, view existing tasks, update task details and delete tasks.

### 5. Search and Filter

Students can search for tasks and filter them to find the required information easily.

### 6. Task Statistics

The application provides task-related statistics to help students understand their progress.

## F. Backend and Database

The backend is developed using Node.js and Express.js.

MongoDB is used to store user details and task information. Mongoose is used to create database models, manage records and perform database operations.

JWT is used for authentication, while password hashing helps protect user passwords.

The frontend communicates with the backend through API requests.

## G. Folder Structure

```text
StudyNest/
│
├── README.md
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   │
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── events/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
│
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    │
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── api.js
        └── styles.css
```

## H. Testing and Demo Checklist

- [ ] Backend server starts successfully.
- [ ] MongoDB connection works.
- [ ] Frontend opens successfully.
- [ ] New student can register an account.
- [ ] Registered student can log in.
- [ ] Dashboard displays correctly.
- [ ] Student can add a new task.
- [ ] Student can view existing tasks.
- [ ] Student can update task information.
- [ ] Student can delete tasks.
- [ ] Search and filter functionalities work.
- [ ] Task statistics display correctly.
- [ ] User authentication works properly.

## I. Conclusion

StudyNest is designed to make academic task management easier for students. It provides a centralized platform to organize daily activities, manage assignments and track progress.

This project helped in understanding full-stack web development, React components, backend APIs, database management, authentication and the connection between frontend and backend technologies.