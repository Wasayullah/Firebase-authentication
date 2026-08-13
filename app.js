import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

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

const signup = document.querySelector(".auth-btn");

signup.addEventListener("click", (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value;

    createUserWithEmailAndPassword(auth, email, pass)
        .then((userCredential) => {

            const user = userCredential.user;

            Swal.fire({
                title: "Signup Successful!",
                icon: "success",
                showConfirmButton: false,
                timer: 1500
            }).then(() => {

                window.location.href = 'login.html';
            });

        })
        .catch((error) => {
            Swal.fire({
                icon: "error",
                title: `${error.code}`,
                // text: `${error.message}`,

            });
        });
});