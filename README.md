📌 Expense Tracker App
A full-stack Expense Tracker application that allows users to register, login, and manage their daily expenses efficiently.
Built using MERN stack with modern tooling and deployed using Render and Vercel.
🚀 Live Demo
🌐 Frontend: https://your-vercel-url.vercel.app�
🔗 Backend API: https://your-render-url.onrender.com�
🧱 Tech Stack
Frontend
React (Vite)
Axios
React Router
Context API
CSS
Backend
Node.js
Express.js
MongoDB Atlas
Mongoose
JWT Authentication
bcrypt
Deployment
Frontend → Vercel
Backend → Render
Database → MongoDB Atlas
✨ Features
User Registration
User Login (JWT Authentication)
Add Expense
Edit Expense
Delete Expense
View All Expenses
Protected Routes
Secure Password Hashing
RESTful API Structure
Environment Variable Configuration
📂 Project Structure
Copy code

Expense-Tracker-App/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   └── App.jsx
│   ├── vite.config.js
│   └── .env
│
└── README.md
🔐 Environment Variables
Backend (.env)
Copy code

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
Frontend (.env)
Copy code

VITE_API_URL=https://your-render-url.onrender.com
🛠️ Installation & Setup (Local Development)
1️⃣ Clone Repository
Copy code

git clone https://github.com/your-username/Expense-Tracker-App.git
cd Expense-Tracker-App
2️⃣ Backend Setup
Copy code

cd backend
npm install
npm start
Server runs at:
Copy code

http://localhost:5000
3️⃣ Frontend Setup
Copy code

cd frontend
npm install
npm run dev
Frontend runs at:
Copy code

http://localhost:5173
🔌 API Endpoints
Auth Routes
Method
Endpoint
Description
POST
/api/auth/register
Register user
POST
/api/auth/login
Login user
Expense Routes (Protected)
Method
Endpoint
Description
GET
/api/expenses
Get all expenses
POST
/api/expenses
Add expense
PUT
/api/expenses/:id
Update expense
DELETE
/api/expenses/:id
Delete expense
🔒 Authentication Flow
User logs in
Backend generates JWT token
Token stored in frontend (localStorage)
Token sent in Authorization header
Backend verifies using middleware
📈 Future Improvements
Expense category filtering
Monthly analytics dashboard
Charts (Recharts)
Dark mode
Export expenses (CSV)
Role-based access control
Unit & Integration Testing
🎯 Learning Outcomes
Full-stack architecture
JWT authentication
REST API design
Environment variable handling
Production deployment
MongoDB Atlas integration
👨‍💻 Author
Manikanta
Full Stack Developer | MERN Stack | Backend Focused
⭐ If you like this project
Give it a star ⭐ on GitHub.
