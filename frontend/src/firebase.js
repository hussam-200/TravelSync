import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqHC_5_jMMxOgQvh4J1tEc2oiOisxbY3g",
  authDomain: "travelsync-d70dc.firebaseapp.com",
  projectId: "travelsync-d70dc",
  storageBucket: "travelsync-d70dc.firebasestorage.app",
  messagingSenderId: "200729279758",
  appId: "1:200729279758:web:5d5d85af3f573108ba6b5f",
  measurementId: "G-Y9H26GJ4L7"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, analytics, auth, db };