import { useState } from "react";
import { requestNotificationPermission } from "./firebase";

function EnableNotifications() {
  const [message, setMessage] = useState("");

  async function handleEnable() {
    try {
      const token = await requestNotificationPermission();

      if (!token) {
        setMessage("Please allow notifications.");
        return;
      }

      const email = localStorage.getItem("foodloopEmail");

      if (!email) {
        setMessage("Please login first.");
        return;
      }

      const response = await fetch(
        "http://localhost:8080/api/notification-tokens",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, token }),
        }
      );

      if (!response.ok) {
        throw new Error("Token save failed");
      }

      setMessage("Notifications enabled successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Unable to enable notifications.");
    }
  }

  return (
    <div>
      <button onClick={handleEnable}>
        Enable Mobile Notifications
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default EnableNotifications;