
  
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
  import { getAuth, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js"

  const firebaseConfig = {
    apiKey: "AIzaSyAWZl48_s-hi28p3f3Im7gw4NRaG6aeT4w",
    authDomain: "ctc-msre.firebaseapp.com",
    projectId: "ctc-msre",
    storageBucket: "ctc-msre.firebasestorage.app",
    messagingSenderId: "651979705875",
    appId: "1:651979705875:web:220dd8f8d5b520346779e6",
    measurementId: "G-NFEZKLV4YG"
  };
  const app = initializeApp(firebaseConfig);
  const auth = getAuth();
  const signUp = () => {
signInWithCustomToken(auth, token)
  .then((userCredential) => {
    // Signed in
    const user = userCredential.user;
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ...
  });
}
