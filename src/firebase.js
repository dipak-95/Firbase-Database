// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBjSRr5UJZn9gggTsrzZN7FkJkshAiR5u4",
  authDomain: "data-send-and-recive.firebaseapp.com",
  projectId: "data-send-and-recive",
  storageBucket: "data-send-and-recive.firebasestorage.app",
  messagingSenderId: "723578715593",
  appId: "1:723578715593:web:08c18cc46a8cdf818a3c18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
