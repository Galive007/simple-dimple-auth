import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBqyByvYOKA6fuNm4B9JDnA1uXnKXcpDV8",
    authDomain: "simple-dimple-auth-f201b.firebaseapp.com",
    projectId: "simple-dimple-auth-f201b",
    storageBucket: "simple-dimple-auth-f201b.firebasestorage.app",
    messagingSenderId: "270849282827",
    appId: "1:270849282827:web:1802f8599c059b7025880e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);