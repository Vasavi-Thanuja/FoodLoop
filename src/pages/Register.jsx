
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "",
    location: "",
    mobileNumber: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleRegister(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/register",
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
          typeof data === "string"
            ? data
            : "Registration failed. Please try again."
        );
      }

      setMessage("Registration successful! Please login.");

      setFormData({
        fullName: "",
        email: "",
        password: "",
        role: "",
        location: "",
        mobileNumber: ""
      });

      setTimeout(() => navigate("/login"), 1500);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-info">
        <span className="auth-tag">WELCOME TO FOODLOOP</span>

        <h1>
          Small Acts.<br />
          <span>Big Impact.</span>
        </h1>

        <p>
          Join a community that believes no food should go to waste
          while people go hungry.
        </p>

        <div className="auth-benefits">
          <div>✓ Connect with food donors</div>
          <div>✓ Support people in need</div>
          <div>✓ Be part of the change</div>
        </div>
      </div>

      <div className="auth-card">

        <div className="auth-heading">
          <h2>Create Account</h2>
          <p>Register to become a part of FoodLoop.</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">

          <div className="form-field">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobileNumber"
              placeholder="Enter 10-digit mobile number"
              value={formData.mobileNumber}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              title="Please enter a valid 10-digit mobile number"
              required
            />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          <div className="form-field">
            <label>I want to join as</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Choose your role</option>
              <option value="DONOR">Food Donor</option>
              <option value="NGO">NGO</option>
              <option value="VOLUNTEER">Volunteer</option>
            </select>
          </div>

          {formData.role === "NGO" && (
            <div className="form-field">
              <label>NGO Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter your NGO location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create My Account →"}
          </button>

        </form>

        {message && (
          <div className="auth-message">{message}</div>
        )}

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login here</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
