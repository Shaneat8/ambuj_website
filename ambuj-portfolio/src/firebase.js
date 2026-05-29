// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBRQAAWsGPFt_cl-LC2LLjROvd_VVk9GSQ",
  authDomain: "ambuj-2a424.firebaseapp.com",
  projectId: "ambuj-2a424",
  storageBucket: "ambuj-2a424.firebasestorage.app",
  messagingSenderId: "533126256560",
  appId: "1:533126256560:web:eee070f706f7dd8878a875",
  measurementId: "G-Q3PP0QJRMZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
 
export const db   = getFirestore(app)
export const auth = getAuth(app)
