import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/src/sweetalert2.js";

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

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value;

    try {

        await signInWithEmailAndPassword(auth, email, pass);

        await Swal.fire({
            icon: "success",
            title: "Welcome Back!",
            text: "Login successful.",
            confirmButtonText: "Continue",
            confirmButtonColor: "#6366f1"
        });

        window.location.href = "success.html";

    } catch (error) {

        let message = "Unable to login.";

        switch (error.code) {

            case "auth/invalid-credential":
                message = "Email or password is incorrect.";
                break;

            case "auth/user-not-found":
                message = "No account exists with this email.";
                break;

            case "auth/wrong-password":
                message = "Incorrect password.";
                break;

            case "auth/invalid-email":
                message = "Please enter a valid email address.";
                break;

            case "auth/network-request-failed":
                message = "Check your internet connection.";
                break;
        }

        Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: message,
            confirmButtonColor: "#6366f1"
        });

        console.error(error);
    }
});