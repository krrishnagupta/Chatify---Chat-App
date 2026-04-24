<div align="center">
  <img src="frontend/public/logo.png" alt="Chatify Logo" width="120" />
  <h1>Chatify</h1>
  <p><strong>A Modern, Full-Stack Real-Time Chat Application</strong></p>
</div>

<br />

## 📖 Overview

Chatify is a beautiful, feature-rich real-time chat application built with the MERN stack (MongoDB, Express, React, Node.js). It features a sleek glassmorphism UI, custom authentication, real-time messaging, and media sharing capabilities.

![Chat App Screenshot](frontend/public/chat_Screenshot.png)

## ✨ Key Features

- **Real-Time Communication**: Instant messaging powered by Socket.io.
- **Custom Authentication**: Secure JWT-based authentication without relying on 3rd-party services.
- **Modern UI/UX**: Stunning dark violet/indigo theme with glassmorphism effects, built with Tailwind CSS.
- **User Presence**: Live online/offline status indicators.
- **Rich Media Support**: Seamlessly upload and share images via Cloudinary.
- **Audio Feedback**: Built-in notification and typing sounds (with a user toggle).
- **Email Integration**: Automated welcome emails upon signup using Resend.
- **Security & Performance**: API rate-limiting powered by Arcjet to ensure stable performance.

## 🛠️ Technology Stack

**Frontend:**
- [React](https://reactjs.org/) (via Vite)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) for State Management
- [Lucide React](https://lucide.dev/) for elegant icons

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) & Mongoose
- [Socket.io](https://socket.io/) for WebSockets
- [Cloudinary](https://cloudinary.com/) for media storage
- [Resend](https://resend.com/) for email services
- [Arcjet](https://arcjet.com/) for API rate-limiting

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- Accounts for Cloudinary, Resend, and Arcjet for API keys

### 1. Environment Setup

Create a `.env` file in the `/backend` directory and configure the following variables:

```env
# Server
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5174

# Database
MONGO_URI=your_mongo_uri_here

# Authentication
JWT_SECRET=your_jwt_secret

# Email (Resend)
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=your_email_from_address
EMAIL_FROM_NAME=your_email_from_name

# Media (Cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Security (Arcjet)
ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development
```

### 2. Installation & Running

You will need to run the frontend and backend servers concurrently. Open two separate terminal instances:

**Start the Backend:**
```bash
cd backend
npm install
npm run dev
```

**Start the Frontend:**
```bash
cd frontend
npm install
npm run dev
```

The application will be accessible at `http://localhost:5174`.

---
<div align="center">
  <i>Built with ❤️ for seamless communication.</i>
</div>
