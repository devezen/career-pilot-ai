// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLUhZMza2F20Nvv59U4uDFZWrq8BXol8g",
  authDomain: "careerpilot-ai-491dd.firebaseapp.com",
  projectId: "careerpilot-ai-491dd",
  storageBucket: "careerpilot-ai-491dd.firebasestorage.app",
  messagingSenderId: "556650658926",
  appId: "1:556650658926:web:68abf343a7c0a6f763ba7f",
  measurementId: "G-4LW1W9X9W4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);