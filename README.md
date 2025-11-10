# fullstack-auth-app

This repository is a sample full-stack authentication portfolio app built for **Anushka Gahukar** — Student at Symbiosis Institute of Technology, Nagpur (Computer Science & Engineering).

## Features
- Node.js + Express backend with MongoDB (Mongoose)
- JWT-based authentication (signup, login, protected routes)
- Password hashing with bcryptjs
- CORS and dotenv support
- React + Vite frontend with React Router
- JWT stored in localStorage for session persistence
- Simple portfolio landing page highlighting Anushka's education, skills, and publications (includes IEEE paper link)

## Folder structure
See the provided structure in the project.

## Setup

### Backend
1. Navigate to `backend`:
```bash
cd backend
```
2. Install dependencies:
```bash
npm install
```
3. Create a `.env` file (a template is included). Example:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fullstack-auth
JWT_SECRET=your_jwt_secret_here
```
4. Start server:
```bash
npm run dev
```
Server will run at `http://localhost:5000`.

### Frontend
1. Navigate to `frontend`:
```bash
cd frontend
```
2. Install dependencies:
```bash
npm install
```
3. Set environment variable (optional) by creating `.env` in frontend:
```
VITE_API_URL=http://localhost:5000/api
```
4. Start dev server:
```bash
npm run dev
```
Frontend will run at `http://localhost:3000`.

## Notes
- This project uses a placeholder profile image. Replace it in `frontend/public` or change the `src` in `Home.jsx`.
- For production, follow best practices for storing JWTs (consider httpOnly cookies) and securing secrets.

## Acknowledgements
- Portfolio content references:
  - IEEE paper: Techno-Psychological Dynamics: Understanding Human Interaction with Technology — https://ieeexplore.ieee.org/document/11203604
  - GitHub: https://github.com/anushkagahukar
