import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "vidtrackr-lite",
  "appId": "1:993588724147:web:b50f099edfa7c4c7678bc6",
  "storageBucket": "vidtrackr-lite.firebasestorage.app",
  "apiKey": "AIzaSyCbohYw_nm2EX9rbtU3upMLhfqBw1NteaI",
  "authDomain": "vidtrackr-lite.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "993588724147"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth = getAuth(app);

export { app, auth };
