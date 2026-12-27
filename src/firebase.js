import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web Polling app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBlzwn96sGdbL4zOYVw-LmVzKE82MIFmuI",
  authDomain: "polling-app-85587.firebaseapp.com",
  databaseURL: "https://polling-app-85587-default-rtdb.firebaseio.com",
  projectId: "polling-app-85587",
  storageBucket: "polling-app-85587.firebasestorage.app",
  messagingSenderId: "1059217841304",
  appId: "1:1059217841304:web:d24fb49b9db7ec439a04ed"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);