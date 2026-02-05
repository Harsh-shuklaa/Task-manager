import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAeYkWYMRz8c-AoHYrtEXRkdyCWvV8yO70",
  authDomain: "task-manager-76094.firebaseapp.com",
  projectId: "task-manager-76094",
  storageBucket: "task-manager-76094.firebasestorage.app",
  messagingSenderId: "261972569509",
  appId: "1:261972569509:web:ea5635727fdddc5252cc4c",
  measurementId: "G-ZG085WK4L0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
