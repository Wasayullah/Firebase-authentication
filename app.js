

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword()} from"https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js"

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
const auth = getAuth(app);
const signup = document.querySelector(".btn")
signup.addEventListener("click", () => {

    const email = document.getElementById("email");
    const pass = document.getElementById("pass");

    createUserWithEmailAndPassword()(auth, email.value, pass.value)
        .then((userCredential) => {
            console.log("You are loged in !")
            const user = userCredential.user;

        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorMessage)
        });
})

