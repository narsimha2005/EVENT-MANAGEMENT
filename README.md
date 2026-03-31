# EventFlow — Event Management & Booking System

A full-stack web application built with **React**, **Spring Boot**, and **MySQL**.

---

## Quick Start

### Step 1 — Setup Database
Open MySQL Workbench → File → Open SQL Script → select `database/schema.sql` → Press Ctrl+Shift+Enter

### Step 2 — Configure Backend
Open `backend/src/main/resources/application.properties` and update:
```
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Step 3 — Run Backend (Terminal 1 in VS Code)
```
cd backend
mvn spring-boot:run
```
Wait for: **EventFlow Backend is RUNNING!**

### Step 4 — Run Frontend (Terminal 2 in VS Code)
```
cd frontend
npm install
npm start
```
Browser opens at http://localhost:3000

---

## Login Credentials

| Role  | Email                    | Password |
|-------|--------------------------|----------|
| Admin | admin@eventflow.com      | admin123 |
| User  | john@example.com         | user123  |

---

## Tech Stack
- Frontend: React 18 + React Router + Axios
- Backend:  Java 17 + Spring Boot 3.2 + Spring Data JPA
- Database: MySQL 8.0
- Build:    Maven

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET/POST /api/events
- PUT/DELETE /api/events/{id}
- GET/POST /api/bookings
- GET /api/bookings/user/{id}
- PUT /api/bookings/{id}/cancel
