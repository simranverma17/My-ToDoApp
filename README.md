# My ToDoApp

A full-stack Todo application built with React (frontend) and Node.js/Express (backend), using Firebase Firestore for secure and scalable data storage. This app allows users to add, edit, mark, and delete tasks with a responsive UI.

---

## 🚀 Features
- **Frontend**: React with modular CSS for a clean, modern interface
- **Backend**: Node.js & Express with Firebase Admin SDK
- **Database**: Google Firebase Firestore for real-time data handling
- Add, update, and delete tasks
- Mark tasks as completed
- Responsive design for mobile and desktop

---

## 🛠 Tech Stack
### Frontend
- React
- React Router DOM
- Vite
- Modular CSS

### Backend
- Node.js
- Express
- Firebase Admin SDK
- CORS
- dotenv

---

## 📂 Project Structure
todo-fullstack/
│
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   │   └── todos.js
│   ├── firebase/
│   │   └── serviceAccountKey.json    # (downloaded from Firebase console; keep private)
│   └── .env.example
│
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx
    │   ├── App.module.css
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── TodoList.jsx
    │   │   └── TodoItem.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── About.jsx
    │   │   └── NotFound.jsx
    │   └── styles/
    │       ├── Navbar.module.css
    │       ├── TodoList.module.css
    │       └── TodoItem.module.css
    └── public/
        └── favicon.ico
