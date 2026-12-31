
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Donate from "./pages/Donate";
import AvailableFood from "./pages/AvailableFood";
import About from "./pages/About";
import Register from "./pages/Register";
import Login from "./pages/Login";

import EnableNotifications from "./firebase/EnableNotifications";

import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [email, setEmail] = useState(
    localStorage.getItem("foodloopEmail") || ""
  );
  const [role, setRole] = useState(
    localStorage.getItem("foodloopRole") || ""
  );

  useEffect(() => {
    async function loadNotifications() {
      const savedEmail = localStorage.getItem("foodloopEmail");

      if (!savedEmail) return;

      setEmail(savedEmail);
      setRole(localStorage.getItem("foodloopRole") || "");

      try {
        const response = await fetch(
          `http://localhost:8080/api/notifications?email=${encodeURIComponent(savedEmail)}`
        );

        if (response.ok) {
          const data = await response.json();
          setNotifications(data);
        }
      } catch (error) {
        console.error("Notification error:", error);
      }
    }

    loadNotifications();

    const interval = setInterval(loadNotifications, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <BrowserRouter>
      <div className="app">

        <header className="navbar">
          <h1>FoodLoop</h1>

          <nav>
            <Link to="/">Home</Link>

            {email && role === "NGO" ? (
              <Link to="/available">Pickup Food</Link>
            ) : (
              <>
                <Link to="/donate">Donate Food</Link>
                <Link to="/available">Available Food</Link>
              </>
            )}

            <Link to="/about">About Us</Link>

            {!email ? (
              <>
                <Link to="/register">Register</Link>
                <Link to="/login">Login</Link>
              </>
            ) : (
              <button
                onClick={() => {
                  localStorage.removeItem("foodloopEmail");
                  localStorage.removeItem("foodloopRole");
                  localStorage.removeItem("foodloopName");
                  localStorage.removeItem("foodloopLocation");

                  setEmail("");
                  setRole("");
                  setNotifications([]);
                  window.location.href = "/";
                }}
              >
                Logout
              </button>
            )}

            {email && <EnableNotifications />}

            {email && (
              <div className="notification-container">
                <button
                  className="notification-bell"
                  onClick={() =>
                    setShowNotifications(!showNotifications)
                  }
                >
                  🔔

                  {notifications.length > 0 && (
                    <span className="notification-count">
                      {notifications.length}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="notification-dropdown">
                    <h3>Notifications</h3>

                    {notifications.length === 0 ? (
                      <p>No notifications yet.</p>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          className="notification-item"
                          key={notification.id}
                        >
                          <p>{notification.message}</p>
                          <small>
                            {new Date(
                              notification.createdAt
                            ).toLocaleString()}
                          </small>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/available" element={<AvailableFood />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>

        <footer>
          <p>
            FoodLoop © 2026 | Together Against Food Waste
          </p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;
