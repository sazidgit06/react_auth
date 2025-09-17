// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBb6fcz8N_0Mgx4gbSZCGNI9JMbD5kT_rU",
  authDomain: "react-auth-cd7d4.firebaseapp.com",
  projectId: "react-auth-cd7d4",
  storageBucket: "react-auth-cd7d4.firebasestorage.app",
  messagingSenderId: "672594103934",
  appId: "1:672594103934:web:467f37b6741544e727922f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);