# Availboard

Availboard is a web application built with **Angular** that provides an employee availability board.  
It allows users to authenticate and manage employee-related information through a modern, component-based interface.

The project is containerized using **Docker**, making it easy to run locally or deploy consistently across environments.

---

## 🚀 Features

- User authentication 
- Employee management
  - Add employee
  - Delete employee
  - Display employee cards
  - TV-board style overview
- Modular Angular architecture
- Custom theme styling
- Dockerized setup for development and deployment

---

## 🛠️ Tech Stack

- **Frontend**: Angular
- **Styling**: CSS / SCSS
- **Backend / SSR**: Angular server-side rendering
- **Containerization**: Docker & Docker Compose
- **Package Manager**: npm

---


## ⚙️ Prerequisites

Make sure you have the following installed:

- **Node.js** (>= 18 recommended)
- **npm**
- **Docker** (optional, for containerized setup)
- **Docker Compose** (optional)
- clone and install the backend: 
```bash
git clone https://gitlab.com/personal-project6012826/availboard_api
```
- clone this project :
```bash
git clone https://gitlab.com/personal-project6012826/availboord
```
---

## ▶️ Running the Project Locally

### 1️⃣ Install dependencies

```bash
npm install
```
2️⃣ Start the development server
```bash
npm start
```
or 
```bash
ng serve
```
The application will be available at: http://localhost:4200

## 🐳 Running with Docker
Build and start containers 
```bash
docker compose up --build
```

To stop containers:
```bash
docker compose down
```
---
## 📌 Notes

- This project follows Angular best practices (component separation, routing, configuration files).
- Static assets are served from the public/ directory.
- Server-side files are included for SSR and production readiness.

---
## 📄 License

This project is developed as a personal project. You are free to explore, learn from, and adapt it.

