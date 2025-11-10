import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import "./styles.css";

export default function App() {
  return (
    <AuthProvider>
      <header className="header">
        <div style={{ fontWeight: 700 }}>Anushka Gahukar</div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/signup" style={{ marginLeft: 12 }}>
            Signup
          </Link>
          <Link to="/login" style={{ marginLeft: 12 }}>
            Login
          </Link>
        </nav>
      </header>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/protected"
            element={
              <ProtectedRoute>
                <div className="card">
                  You are viewing a protected page.
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>

        <footer className="footer small">
          Built as a fullstack auth demo portfolio for Anushka Gahukar
        </footer>
      </div>
    </AuthProvider>
  );
}
