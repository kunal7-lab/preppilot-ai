// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "preppilot-ai-938f7.firebaseapp.com",
  projectId: "preppilot-ai-938f7",
  storageBucket: "preppilot-ai-938f7.firebasestorage.app",
  messagingSenderId: "649744097456",
  appId: "1:649744097456:web:4b42a7768ec5fe68659b75"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };
