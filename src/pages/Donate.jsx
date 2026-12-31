
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Donate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    foodName: "",
    quantity: "",
    location: "",
    expiryTime: "",
    donorName: "",
    donorEmail: ""
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleDonate(e) {
    e.preventDefault();

    setMessage("");
    setSuccess(false);
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/foods",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error("Food donation failed! Please try again.");
      }

      setSuccess(true);

      setMessage(
        "🎉 Donation Successful! Your food donation details have been submitted successfully. Thank you for helping people in need!"
      );

      setFormData({
        foodName: "",
        quantity: "",
        location: "",
        expiryTime: "",
        donorName: "",
        donorEmail: ""
      });

      setTimeout(() => {
        navigate("/available");
      }, 2500);

    } catch (error) {
      setSuccess(false);
      setMessage(error.message);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="donate-page">

      <div className="donate-intro">

        <span className="donate-tag">
          MAKE A DIFFERENCE
        </span>

        <h1>
          Share Food. <span>Spread Hope.</span>
        </h1>

        <p>
          Your extra food can become someone's next meal.
          Connect with NGOs and help reduce food waste.
        </p>

        <div className="donate-points">
          <div>✓ Reduce food waste</div>
          <div>✓ Support communities</div>
          <div>✓ Make every meal count</div>
        </div>

      </div>

      <div className="donate-card">

        <div className="donate-card-heading">
          <h2>Donate Food</h2>
          <p>
            Enter the details of your surplus food below.
          </p>
        </div>

        <form
          onSubmit={handleDonate}
          className="donate-form"
        >

          <div className="form-field">
            <label>Donor Name</label>

            <input
              type="text"
              name="donorName"
              placeholder="Enter your full name"
              value={formData.donorName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Email Address</label>

            <input
              type="email"
              name="donorEmail"
              placeholder="Enter your email"
              value={formData.donorEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Food Name</label>

            <input
              type="text"
              name="foodName"
              placeholder="Example: Veg Meals"
              value={formData.foodName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Quantity</label>

            <input
              type="text"
              name="quantity"
              placeholder="Example: 20 plates"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Pickup Location</label>

            <input
              type="text"
              name="location"
              placeholder="Enter pickup address"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Food Expiry Date & Time</label>

            <input
              type="datetime-local"
              name="expiryTime"
              value={formData.expiryTime}
              onChange={handleChange}
              min={
                new Date(
                  Date.now() -
                  new Date().getTimezoneOffset() * 60000
                ).toISOString().slice(0, 16)
              }
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Donate Food →"}
          </button>

        </form>

        {message && (
          <div
            className="donate-message"
            style={{
              marginTop: "20px",
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: success ? "#d4edda" : "#f8d7da",
              color: success ? "#155724" : "#721c24",
              fontWeight: "bold",
              textAlign: "center"
            }}
          >
            {message}
            {success && (
              <p>Redirecting to Available Food page...</p>
            )}
          </div>
        )}

      </div>

    </div>
  );
}

export default Donate;
