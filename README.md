ShelfSync - Full-Stack MERN Book Tracker

A modern, full-stack MERN application that allows users to create an account, manage a personal library of books, and track their reading progress.

This is a portfolio-grade project that includes a secure, token-based authentication system, file uploads, advanced backend filtering, and a responsive, "glassmorphism" style frontend.

✨ Core Features

Full-Stack MERN Architecture: Built with a Node.js/Express backend, React frontend, and MongoDB database.

Secure Authentication: Full user registration and login system using bcrypt for password hashing and JSON Web Tokens (JWT) for secure, stateless sessions.

User-Specific Data: All books are tied to the user who created them. Users can only see and manage their own books.

File Uploads: Users can upload cover images for their books, which are stored on the server.

Advanced Backend:

Smart API: The backend handles all filtering, searching, and sorting, which is highly scalable.

Pagination: The API sends data in "pages" (8 books at a time) to handle large libraries.

Storage Management: Automatically deletes a book's cover image from the server when the book is deleted.

Modern Frontend:

Professional UI/UX: Built with a "frosted glass" aesthetic, custom animations, and gradient backgrounds.

Efficient Data Fetching: Uses a useDebounce hook to prevent excessive API calls while searching.

User Feedback: Includes "toast" notifications for all user actions (e.g., "Book added!", "Error: Title required.").

Component-Based: Professionally refactored into a clean, easy-to-read file structure.

🛠️ Technical Stack

Backend: Node.js, Express, MongoDB (with Mongoose), JWT, Bcrypt.js, Multer

Frontend: React (with Hooks), Vite, react-hot-toast

Styling: Custom CSS (no libraries)

Database: MongoDB Atlas

🚀 How to Run This Project Locally

This project is in a "monorepo" (one folder with two sub-projects). You will need two terminals running at the same time.

Prerequisites

Node.js (v18 or higher)

MongoDB Atlas (a free cloud account)

1. Backend Server

Navigate to the backend folder:

cd my-bookstore-app/backend


Install all dependencies:

npm install


Create a .env file and add your MONGO_URI and JWT_SECRET.

Start the server:

npm start


(The server will run on http://localhost:5000)

2. Frontend App

Open a second terminal and navigate to the frontend folder:

cd my-bookstore-app/frontend


Install all dependencies:

npm install


Start the frontend development server:

npm run dev


(The app will open on http://localhost:5173 or a similar port)
