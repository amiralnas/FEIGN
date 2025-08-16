import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBr2KpmQW6dVA07WES30ZO6rfJsLWFT0NE",
  authDomain: "ur-map-fa3b5.firebaseapp.com",
  databaseURL: "https://ur-map-fa3b5-default-rtdb.firebaseio.com",
  projectId: "ur-map-fa3b5",
  storageBucket: "ur-map-fa3b5.firebasestorage.app",
  messagingSenderId: "1061405775381",
  appId: "1:1061405775381:web:58a69e89feda0d1c9fa01c",
  measurementId: "G-X67SZCDRWR",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
