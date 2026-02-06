// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcieLze4rFvOAV2ODeZ86lCUdodUUa1Ro",
  authDomain: "instagram-reels-app-14df5.firebaseapp.com",
  projectId: "instagram-reels-app-14df5",
  storageBucket: "instagram-reels-app-14df5.appspot.com",
  messagingSenderId: "708552563310",
  appId: "1:708552563310:web:4a24d2afe8edc7a10de47f",
  measurementId: "G-B5CYWT4ZHW",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Firestore database
const db = getFirestore(app);

//Analytics (safe check)
// eslint-disable-next-line no-unused-vars
let analytics;
isSupported().then((supported) => {
    if (supported) {
        analytics = getAnalytics(app);
    }
});

//exports
export { db };
export default app;

