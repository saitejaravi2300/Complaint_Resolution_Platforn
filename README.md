# Complaint Management App

This project is a full-stack complaint management system that allows users to register, sign in, submit complaints, and manage their profile. It includes a modern frontend experience and a Node.js/Express backend connected to MongoDB.

## Project Overview

The application is designed to help users:

- Create an account and log in securely
- Submit and view complaints
- Access a personal dashboard
- Contact support through the contact page
- Browse public pages such as Home, About, and Contact

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs
- CORS and dotenv

## Project Structure

- frontend/: React + Vite client application
- backend/: Express server and REST APIs
- backend/models/: MongoDB schemas
- backend/routes/: API endpoints for auth, complaints, and contact
- backend/controllers/: Business logic for each feature

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

## Available Scripts

### Frontend
- npm run dev: start the development server
- npm run build: build the app for production
- npm run preview: preview the production build
- npm run lint: run the linter

### Backend
- npm run dev: start the server with nodemon
- npm start: start the server

## Notes

Make sure your environment has the required MongoDB connection settings configured in the backend configuration files before running the app.
