import { initializeApp, getApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
// @ts-expect-error - Typed incorrectly in some Firebase versions but works at runtime as directed by Firebase.
import { initializeAuth, getAuth, getReactNativePersistence, Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyApOlDmBRoBAJoH11b6nSg1gxCikP_XfJg",
    authDomain: "safeher-e0a2a.firebaseapp.com",
    projectId: "safeher-e0a2a",
    storageBucket: "safeher-e0a2a.firebasestorage.app",
    messagingSenderId: "702740257831",
    appId: "1:702740257831:web:bab1735858dfb7e2058202",
    measurementId: "G-MKD58PZRFE"
};

// Initialize Firebase only if it hasn't been initialized already
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth with persistense (handling hot reloads)
let auth: Auth;
try {
    auth = getAuth(app);
} catch (e) {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
    });
}

// Initialize Firestore
const db = getFirestore(app);

// Analytics is only available in environments that support it (like web).
// We'll wrap it in a mock or conditional check for React Native.
let analytics;
isSupported().then((supported) => {
    if (supported) {
        analytics = getAnalytics(app);
    }
}).catch(console.error);

export { app, auth, db, analytics };
