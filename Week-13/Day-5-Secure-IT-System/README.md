# Day 5 – Audit Logging, Secrets Management & Password Reset

## Project: Secure IT Access & Audit Management System

A mini secure IT management application built using HTML, CSS,
JavaScript, Node.js and Express.js.

The application demonstrates user authentication, role-based
access control, audit logging, environment variables and
token-based password recovery.

---

## 1. Concepts Learned

### Audit Logging

Recording important user activities, including who performed
an action, what they did and when they did it.

### Secrets Management

Securely storing sensitive application information such as
database passwords, API keys and authentication secrets.

### Environment Variables (.env)

A file used to store application configuration separately
from source code.

### Git Ignore

Prevents sensitive files such as .env from being committed
to a Git repository.

### Token-Based Password Reset

A password recovery method that uses a temporary token to
verify the user's identity during password recovery.

### Password Hashing

Converting passwords into secure hashes before storing them.

### Token Expiration

Setting a time limit after which a password reset token
becomes invalid.

### Token Invalidation

Making a reset token unusable after a successful password reset.

---

## 2. Project Features

- User login.
- Admin, Supervisor and Technician roles.
- Role-based access control.
- Admin-only audit logs.
- User activity tracking.
- Secure password hashing.
- Token-based password recovery.
- Reset token expiration.
- Reset token invalidation.
- Environment variable configuration.
- Login rate limiting.
- Input validation using Zod.
- Security headers using Helmet.

---

## 3. Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- Express Session
- bcryptjs
- dotenv
- Zod
- Helmet
- express-rate-limit
- Node.js Crypto Module

---

## 4. Project Structure

```text
Day-5-Secure-IT-System/
│
├── server.js
├── index.html
├── .env
├── .gitignore
└── README.md
```
