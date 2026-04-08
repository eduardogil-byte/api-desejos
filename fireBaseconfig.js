import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI5SQIL8VtTaGLKXhQUqfWbQiRVeC1hBE",
  authDomain: "senai-6-4.firebaseapp.com",
  databaseURL: "https://senai-6-4-default-rtdb.firebaseio.com",
  projectId: "senai-6-4",
  storageBucket: "senai-6-4.firebasestorage.app",
  messagingSenderId: "493985578225",
  appId: "1:493985578225:web:f26251f7581f0a948b7d50",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };
