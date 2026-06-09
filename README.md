# To-Do List Dimar
A secure, priority-based task management web application featuring complete CRUD capabilities, user-specific data isolation, and an accessible, high-contrast user interface. Built with a decoupled architecture, the system seamlessly integrates an independently deployed React.js client and an Express.js RESTful API to ensure system modularity and scalability. All user data and tasks are securely stored in a highly normalized relational database.

## Live Demo
Frontend: https://to-do-list-dimar.vercel.app <br>
Backend API: https://to-do-list-dimar-backend.vercel.app <br>
Backend Github: https://github.com/Dimar-I-T/to-do-list-dimar-backend

# Tech Stack
![React.js](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Neon](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![NPM](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)

# System Architecture
This project utilizes a decoupled client-server architecture, ensuring a clear separation of concerns, scalability, and ease of maintenance. The system is divided into three main operational layers:

### 1. Presentation Layer (Frontend)
- Built entirely with **React.js**, delivering a responsive, high-contrast user interface tailored for accessibility.
- Operates independently and communicates with the backend exclusively via RESTful HTTP requests.
- Securely handles client-side state management and stores JSON Web Tokens (JWT) upon user login to maintain active sessions.

### 2. Application Layer (Backend API)
- Developed using **Node.js** and **Express.js**, deployed on a separate server/URL.
- Acts as the central hub for business logic, processing complete CRUD operations for tasks and managing priority-based sorting algorithms.
- Enforces strict security protocols through custom middleware that validates JWTs, ensuring users can only access, update, or delete their isolated data.

### 3. Data Layer (Database)
- Powered by **Neon (Serverless PostgreSQL)**, providing a highly reliable and scalable storage solution.
- Structured with a strictly normalized relational database schema to eliminate data redundancy, guarantee data integrity, and establish secure foreign key relationships between `Users` and their respective `Tasks`.

# Installation Guide
- Clone this repository <br>
