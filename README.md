# AI Cold Email Generator 🚀

An AI-powered full-stack web application that helps users generate personalized cold emails, LinkedIn messages, and professional follow-up emails using artificial intelligence.

The application simplifies professional outreach by transforming a simple user prompt into ready-to-use communication content.

## 🌟 Key Features

- **AI-Powered Email Generation:** Generate personalized cold emails based on user-provided prompts.
- **Email Subject Generation:** Automatically generate relevant and professional email subject lines.
- **LinkedIn DM Generation:** Create personalized LinkedIn messages for professional networking.
- **Follow-up Email Generation:** Generate follow-up emails to improve communication and response rates.
- **User Authentication:** Secure registration and login using JWT authentication.
- **Email Verification:** OTP-based email verification through Nodemailer and Gmail SMTP.
- **Password Encryption:** Secure password hashing using bcrypt.
- **Email Generation History:** Automatically save generated content in MongoDB.
- **Protected Routes:** Secure access to application features using JWT middleware.
- **Responsive User Interface:** Modern interface built with React and Tailwind CSS.
- **Monorepo Architecture:** Manage frontend and backend in one repository and run them together using Concurrently.

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Nodemailer
- Axios

### AI Integration
- Groq API / AI model integration

### Development Tools
- Git & GitHub
- Postman
- Concurrently


## 🏗️ Project Architecture

The application follows a monorepo structure with separate frontend and backend directories.

```text
AI-Cold-Email-Generator/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## 🔄 Application Workflow

1. A new user registers with their name, email, and password.
2. The backend validates the information and securely hashes the password.
3. An OTP is generated and sent to the user's email address.
4. The user verifies their email using the OTP.
5. After verification, the user can log in securely.
6. The authenticated user submits a prompt describing their professional outreach requirements.
7. The backend sends the prompt to the AI service.
8. The AI generates:
   - Email subject line
   - Cold email
   - LinkedIn direct message
   - Follow-up email
9. Generated content is returned to the frontend and saved in MongoDB.
10. Users can access their previously generated content through the application history.

## 🗄️ Database Structure

MongoDB is used for storing application data.

**1. Users Collection**

Stores user account information:

- Name
- Email
- Hashed password
- Email verification status
- OTP
- OTP expiration time

**2. Email History Collection**

Stores generated email information, including:

- User reference
- User prompt
- AI-generated content
- Generation history
- Timestamps

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd AI-Cold-Email-Generator
```

### 3. Install Dependencies

```bash
npm run install-all
```

This command installs dependencies for the root project, frontend, and backend.

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Configure the required variables according to your backend implementation:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GROQ_API_KEY=your_ai_api_key

EMAIL_USER=your_email_address

EMAIL_PASS=your_email_app_password
```

**Important:** Never upload your actual `.env` file, API keys, database credentials, or email passwords to GitHub.

### 5. Run the Application

From the root directory, execute:

```bash
npm run dev
```

This starts the frontend and backend development servers together.

### 6. Access the Application

```text
Frontend: http://localhost:5173

Backend:  http://localhost:5000
```

## 🔐 Security Implementation

- JWT-based authentication.
- Password hashing with bcryptjs.
- OTP-based email verification.
- Protected backend API routes.
- Environment variables for sensitive credentials.
- User-specific email generation history.

## 🧪 API Testing

Postman can be used to test the backend APIs.

Main API modules include:

| Module | Functionality |
|---|---|
| Authentication | User registration |
| Authentication | OTP verification |
| Authentication | User login |
| AI Generation | Generate cold emails |
| Email History | Save and retrieve generated content |

## 🎯 Project Objective

The primary objective of this project is to demonstrate practical full-stack development skills by integrating artificial intelligence with a secure authentication system and database-driven application.

It demonstrates experience with:

- Full-stack MERN development.
- REST API development.
- AI API integration.
- Authentication and authorization.
- MongoDB database management.
- Third-party email service integration.
- Monorepo project architecture.
- Frontend and backend integration.

## 👨‍💻 Author

**Nihal Singh**

Full Stack Developer | MERN Stack Developer




⭐ If you find this project useful, consider giving it a star!
