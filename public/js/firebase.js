import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'ВСТАВИТЬ_API_KEY',
  authDomain: 'ВСТАВИТЬ_PROJECT_ID.firebaseapp.com',
  projectId: 'ВСТАВИТЬ_PROJECT_ID',
  storageBucket: 'ВСТАВИТЬ_PROJECT_ID.appspot.com',
  messagingSenderId: 'ВСТАВИТЬ_SENDER_ID',
  appId: 'ВСТАВИТЬ_APP_ID'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
