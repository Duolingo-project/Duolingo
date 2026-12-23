import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCVLvAekdx7JNDutcEokQzt0m55UjMJbLc",
  authDomain: "duolingo-fb73d.firebaseapp.com",
  projectId: "duolingo-fb73d",
  storageBucket: "duolingo-fb73d.firebasestorage.app",
  messagingSenderId: "669045433804",
  appId: "1:669045433804:web:54effe35a16b61466c6969",
  measurementId: "G-FDC0XCLYFN"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
