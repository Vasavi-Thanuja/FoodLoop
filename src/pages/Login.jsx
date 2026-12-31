
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed!"
        );
      }

      localStorage.setItem("foodloopEmail", data.email);
      localStorage.setItem("foodloopRole", data.role);
      localStorage.setItem("foodloopName", data.fullName);
      localStorage.setItem("foodloopLocation", data.location || "");

      setMessage("Login successful!");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-info">
        <span className="auth-tag">
          🌿 WELCOME BACK TO FOODLOOP
        </span>

        <h1>
          Good to See<br />
          You <span>Again!</span>
        </h1>

        <p>Your kindness makes a difference.</p>
      </div>

      <div className="auth-card">

        <h2>Welcome Back!</h2>
        <p>Login to continue your FoodLoop journey.</p>

        <form onSubmit={handleLogin} className="auth-form">

          <div className="form-field">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login to FoodLoop →"}
          </button>

        </form>

        {message && (
          <div className="auth-message">{message}</div>
        )}

        <div className="auth-switch">
          Don't have an account?{" "}
          <Link to="/register">Create Account</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
