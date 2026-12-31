
import { initializeApp } from "firebase/app";
import {
  getMessaging,
  getToken,
  onMessage
} from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyC1re9OFoV1DZSouB4I-rTtkDs5aDh-x9Q",
  authDomain: "foodloop-50f90.firebaseapp.com",
  projectId: "foodloop-50f90",
  storageBucket: "foodloop-50f90.firebasestorage.app",
  messagingSenderId: "36625266337",
  appId: "1:36625266337:web:e119137dd51a99091b22e0"
};

const app = initializeApp(firebaseConfig);

export const messaging = getMessaging(app);

export async function requestNotificationPermission() {
  try {
    // Request notification permission
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      alert("Please allow notifications.");
      return null;
    }

    // Register Firebase service worker
    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js"
    );

    // Generate FCM token
    const token = await getToken(messaging, {
      vapidKey:
        "BIAL04On9N5xf5DOb021jmEhPl3-el1MvKX3kymP7hV_UeyHRRbxKs6HwVQgiVSNbERldoPS2YOz_-0JzbnOU2I",
      serviceWorkerRegistration: registration
    });

    console.log("FoodLoop FCM Token:", token);

    return token;

  } catch (error) {
    console.error("FCM Error:", error);
    throw error;
  }
}

export { onMessage };
