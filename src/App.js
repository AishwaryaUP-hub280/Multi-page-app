import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";


function Home() {
  return (
    <div className="card">
      <h1>🏠 Welcome</h1>
      <p>This is a modern Multi Page React App.</p>
      <p>Explore different pages using the navigation 🚀</p>
    </div>
  );
}

function About() {
  return (
    <div className="card">
      <h1>ℹ️ About</h1>
      <p>This app is built using React Router.</p>
      <p>It demonstrates Single Page Application (SPA) concept.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="card">
      <h1>📞 Contact</h1>
      <p>Email: example@gmail.com</p>
      <p>Phone: +91 9876543210</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div>

        {/* Navbar */}
        <nav className="navbar">
          <h2 className="logo">🌐 MyApp</h2>

          <div>
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
          </div>
        </nav>

      
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        
        <footer className="footer">
          <p>© 2026 My React App | Built with ❤️</p>
        </footer>

      </div>
    </Router>
  );
}

export default App;