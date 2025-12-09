# 📌 MERN To-Do List App

A fully functional To-Do List Application built using the MERN Stack (MongoDB, Express, React, Node.js).
This app supports full CRUD operations and provides a clean UI with real-time updates.

----------------------------------------------------------------------------------

# ✨ Features

✔ Add New Tasks

✔ Edit Existing Tasks

✔ Delete Tasks

✔ Mark Complete / Incomplete

✔ Real-time UI Update

✔ REST API Integrated with MongoDB

✔ Clean & Simple Interface

----------------------------------------------------------------------------------

#  Screenshots

<img width="641" height="495" alt="image" src="./image.png" />
<img width="831" height="411" alt="image" src="./image copy.png" />
<img width="660" height="331" alt="image" src="./image copy 2.png" />
<img width="769" height="347" alt="image" src="./image copy 3.png" />
<img width="789" height="350" alt="image" src="./image copy 4.png" /> 

----------------------------------------------------------------------------------

# 🛠 Tech Stack

## Frontend

* React (Vite)

* Axios

* CSS / Tailwind (optional)

## Backend

* Node.js

* Express.js

* MongoDB

* Mongoose

----------------------------------------------------------------------------------


# 📂 Project Folder Structure
```pgsql
mern-todo/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── todoController.js
│   ├── models/
│   │   └── Todo.js
│   ├── routes/
│   │   └── todoRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── api.js
    │   ├── components/
    │   │   └── TodoItem.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

----------------------------------------------------------------------------------

# 🚀 Installation Guide

## 🔧 Backend Setup

1. Navigate to backend folder:
```dash
cd backend
```

2. Install required packages:
```dash
npm install
```

3. Create a .env file:
```dash
MONGO_URL=mongodb://127.0.0.1:27017/todoDB
PORT=5000
```

4. Start the backend server:
```dash
npm start
```

Backend runs at: http://localhost:5000

----------------------------------------------------------------------------------

## 🎨 Frontend Setup

1. Navigate to frontend folder:
```dash
cd frontend
```

2. Install dependencies:
```dash
npm install
```

3. Run the React app:
```dash
npm run dev
```


Frontend runs at: http://localhost:5173
