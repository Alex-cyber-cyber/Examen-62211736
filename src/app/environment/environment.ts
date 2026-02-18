
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

 export const firebaseConfig = {
  apiKey: "AIzaSyCK2wJRbpU0MKsGucMiKJBCutqKFXAAyCE",
  authDomain: "examen1-62211736.firebaseapp.com",
  projectId: "examen1-62211736",
  storageBucket: "examen1-62211736.firebasestorage.app",
  messagingSenderId: "1042336999866",
  appId: "1:1042336999866:web:45b3b3a255761f8aded583",
  measurementId: "G-2GLRSFRZV4"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);