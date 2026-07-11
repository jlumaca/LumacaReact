import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8_o-_dwRmSwSllbeWq6-fw81beZYd5zg",
  authDomain: "lumacareact.firebaseapp.com",
  projectId: "lumacareact",
  storageBucket: "lumacareact.firebasestorage.app",
  messagingSenderId: "867483608089",
  appId: "1:867483608089:web:9f0da6a85d9aacfe553688"
};

const app = initializeApp(firebaseConfig);

// Base de datos Firestore
export const db = getFirestore(app);