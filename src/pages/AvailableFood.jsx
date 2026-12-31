
import { useEffect, useState } from "react";

function AvailableFood() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);

  const ngoName = localStorage.getItem("foodloopName") || "";
  const ngoEmail = localStorage.getItem("foodloopEmail") || "";
  const ngoLocation = localStorage.getItem("foodloopLocation") || "";

  async function loadFoods() {
    try {
      const response = await fetch(
        "http://localhost:8080/api/foods"
      );

      if (!response.ok) {
        throw new Error("Unable to load food donations.");
      }

      const data = await response.json();
      setFoods(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFoods();

    const interval = setInterval(loadFoods, 5000);

    return () => clearInterval(interval);
  }, []);

  async function handleAccept(foodId) {
    setMessage("");

    try {
      const params = new URLSearchParams({
        ngoName,
        ngoEmail,
        ngoLocation
      });

      const response = await fetch(
        `http://localhost:8080/api/foods/${foodId}/accept?${params}`,
        { method: "PUT" }
      );

      if (!response.ok) {
        throw new Error("Unable to accept food.");
      }

      setMessage("Food accepted successfully!");
      setSelectedFood(null);

      await loadFoods();
    } catch (error) {
      setMessage(error.message);
    }
  }

  const isNGO = localStorage.getItem("foodloopRole") === "NGO";

  const availableFoods = foods.filter((food) => {
    const isAvailable =
      food.status === "AVAILABLE" &&
      food.expiryTime &&
      new Date(food.expiryTime) > new Date();

    if (!isAvailable) return false;

    if (isNGO) {
      return (
        ngoLocation.trim() !== "" &&
        food.location?.trim().toLowerCase().includes(
          ngoLocation.trim().toLowerCase()
        )
      );
    }

    return true;
  });

  return (
    <div className="page">
      <h1>{isNGO ? "Pickup Food" : "Available Food"}</h1>

      <p>
        {isNGO
          ? `Food donations available in ${ngoLocation}.`
          : "Explore food donations available for NGOs and people in need."}
      </p>

      {message && (
        <p className="donate-message">{message}</p>
      )}

      {isNGO && !ngoLocation && (
        <p>Please add your NGO location in your registration details.</p>
      )}

      {loading && <p>Loading food donations...</p>}

      {!loading && availableFoods.length === 0 && (
        <p>No food donations are currently available in your location.</p>
      )}

      <div className="food-list">
        {availableFoods.map((food) => (
          <div className="food-card" key={food.id}>
            <h2>{food.foodName}</h2>

            <p><strong>Quantity:</strong> {food.quantity}</p>
            <p><strong>Location:</strong> {food.location}</p>
            <p><strong>Donor:</strong> {food.donorName}</p>
            <p><strong>Contact:</strong> {food.donorEmail}</p>
            <p><strong>Expiry:</strong> {food.expiryTime}</p>

            <span>{food.status}</span>

            {isNGO && (
              <>
                <button
                  onClick={() => setSelectedFood(food.id)}
                  disabled={selectedFood !== null}
                >
                  Accept Food
                </button>

                {selectedFood === food.id && (
                  <div>
                    <h3>Confirm Food Acceptance</h3>

                    <p>NGO Name: {ngoName}</p>
                    <p>NGO Email: {ngoEmail}</p>
                    <p>NGO Location: {ngoLocation}</p>

                    <button onClick={() => handleAccept(food.id)}>
                      Confirm Acceptance
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedFood(null)}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AvailableFood;
