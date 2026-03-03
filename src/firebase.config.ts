import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCNHs3alnmSs3sBnqez5wqzMC5AQp0ErfU",
  authDomain: "exam-dfd77.firebaseapp.com",
  databaseURL: "https://exam-dfd77-default-rtdb.firebaseio.com",
  projectId: "exam-dfd77",
  storageBucket: "exam-dfd77.firebasestorage.app",
  messagingSenderId: "544097681464",
  appId: "1:544097681464:web:a9880e4f4624eb32e126cd",
  measurementId: "G-7RFBCLGWTF"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)