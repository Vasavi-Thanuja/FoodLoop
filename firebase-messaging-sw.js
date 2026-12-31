importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyC1re9OFoV1DZSouB4I-rTtkDs5aDh-x9Q",
  authDomain: "foodloop-50f90.firebaseapp.com",
  projectId: "foodloop-50f90",
  storageBucket: "foodloop-50f90.firebasestorage.app",
  messagingSenderId: "36625266337",
  appId: "1:36625266337:web:e119137dd51a99091b22e0"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "FoodLoop";
  const options = {
    body: payload.notification?.body || "You have a new notification!",
    icon: "/favicon.ico"
  };

  self.registration.showNotification(title, options);
});