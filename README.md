# Task Management Application

This is a React-based ToDo application with a Node.js/Express backend. It allows users to add tasks, mark them done, and delete completed tasks. The app uses CSRF tokens for secure API communication and sanitizes input to prevent XSS attacks. The backend stores data in MongoDB.

## Video Demo

[Watch the Demo](https://youtu.be/N7G8KK32bTg)

##Features

- Fetch and use CSRF tokens securely
- Add new tasks with input sanitization (DOMpurify)
- View active tasks with checkboxes to mark done
- View completed tasks and delete them
- Real-time UI updates reflecting backend data
- API communication with CSRF protection and credentials included

## Tech Stack

- Frontend: React, JavaScript, CSS, DOMpurify
- Backend: Node.js, Express
- Database: MongoDB (Mongoose)
