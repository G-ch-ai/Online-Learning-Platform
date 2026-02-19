# 📚 Online Learning Platform - Backend

## 🚀 Project Overview

This is the backend service for the **Online Learning Platform** built using the MERN stack.
It handles user authentication, course management, API routing, middleware, and database integration.

The backend provides secure REST APIs for frontend integration

## 🛠️ Technologies Used

* **Node.js** – JavaScript runtime environment
* **Express.js** – Backend web framework
* **MongoDB** – NoSQL database
* **Mongoose** – MongoDB object modeling
* **JWT (JSON Web Token)** – Authentication & Authorization
* **bcrypt.js** – Password hashing
* **dotenv** – Environment variable management
* **Nodemailer** (if used) – Email services
* 
## 📂 Project Structure

config/        → Database configuration  
controllers/   → Business logic  
middleware/    → Authentication & error handling  
models/        → Database schemas  
routes/        → API routes  
utils/         → Helper functions  
index.js       → Entry point of application  

## 🔐 Features

* User Registration
* User Login
* Password Hashing
* JWT-based Authentication
* Protected Routes
* Email functionality (if implemented)
* Structured MVC Architecture


## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

git clone https://github.com/G-ch-ai/Online-Learning-Platform.git

### 2️⃣ Navigate to backend folder

cd Online-Learning-Platform

### 3️⃣ Install dependencies

npm install

### 4️⃣ Create a .env file

Create a `.env` file in the root directory and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password


### 5️⃣ Start the server

npm start

Server will run on:

http://localhost:5000

## 📌 API Endpoints (Example)

* POST `/api/auth/register`
* POST `/api/auth/login`
* GET `/api/courses`
* POST `/api/courses`


## 👨‍💻 Author

G Chandu
GitHub: https://github.com/G-ch-ai

## 📄 License

This project is for educational purposes.
