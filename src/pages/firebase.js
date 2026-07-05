import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCXhxMkQXwuq52p9K-8npL8BtcQfCei2MY",
  authDomain: "vista-f269b.firebaseapp.com",
  projectId: "vista-f269b",
  storageBucket: "vista-f269b.appspot.com",
  messagingSenderId: "379339188317",
  appId: "1:379339188317:web:yourAppIdHere", // Replace with your app's ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Correctly export the auth object

export default app; // Optional: Export the entire Firebase app if needed elsewhere
