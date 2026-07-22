// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA5tRMgWVzGjeV2nZhGslUjUwYFVDKxGS4",
  authDomain: "dragon-news-breaking-fc567.firebaseapp.com",
  projectId: "dragon-news-breaking-fc567",
  storageBucket: "dragon-news-breaking-fc567.firebasestorage.app",
  messagingSenderId: "113015332814",
  appId: "1:113015332814:web:f9871ed1ee027860dd159f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;