
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  "projectId": "lakshya-translator",
  "appId": "1:1061624082562:web:a3f52c97241c991a5c849b",
  "storageBucket": "lakshya-translator.firebasestorage.app",
  "apiKey": "AIzaSyAPWia2NRuDTSg2gEXSmXm9Nro5MFOq7xk",
  "authDomain": "lakshya-translator.firebaseapp.com",
  "messagingSenderId": "1061624082562"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
