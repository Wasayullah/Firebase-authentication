# Security Policy

## 🔐 Security Overview

This project uses **Firebase Authentication** to handle user authentication and account security.

User passwords are handled by Firebase and are **not stored directly in the project's JavaScript, HTML, or LocalStorage**.

## 📦 Supported Versions

This project is currently under active development.

| Version | Supported          |
| ------- | ------------------ |
| Latest  | :white_check_mark: |
| Older   | :x:                |

Security fixes will primarily be applied to the latest version of the project.

## 🛡️ Authentication Security

The project uses Firebase's official authentication methods:

* `createUserWithEmailAndPassword()`
* `signInWithEmailAndPassword()`

Firebase is responsible for securely processing authentication credentials.

### Important

Do **not**:

* Store passwords in `localStorage`
* Store passwords in plain text
* Commit private credentials or service-account keys
* Expose Firebase Admin SDK credentials in frontend code
* Disable Firebase security rules for production use

The Firebase Web API key included in frontend code is **not considered a private secret**. However, Firebase Authentication and database security rules must still be configured correctly.

## 🚨 Reporting a Vulnerability

If you discover a security vulnerability, please report it privately rather than publicly creating an issue.

When reporting a vulnerability, provide:

* A clear description of the issue
* Steps to reproduce it
* The affected file or component
* Potential security impact
* Any relevant screenshots or proof of concept

Please do not include passwords, API credentials, private keys, or other sensitive information in your report.

## ⏱️ Response

Security reports will be reviewed as soon as reasonably possible.

If the vulnerability is confirmed, the project will be updated and the appropriate security fix will be implemented.

## 🔒 Responsible Disclosure

Please allow reasonable time for the issue to be investigated and fixed before publicly disclosing the vulnerability.

Thank you for helping keep this project secure.
