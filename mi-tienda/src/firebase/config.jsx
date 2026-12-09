// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2ZepO8EeaJZAbgJGSkQpGVTMSeEMvqqY",
  authDomain: "tiendareact-825ec.firebaseapp.com",
  projectId: "tiendareact-825ec",
  storageBucket: "tiendareact-825ec.firebasestorage.app",
  messagingSenderId: "783925892677",
  appId: "1:783925892677:web:e0d033fe482cb5b091f52c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
export { db };