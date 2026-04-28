# Content Broadcasting System (Backend)

A robust backend system for teachers to broadcast educational content to students' smartphones, featuring a multi-stage approval workflow and dynamic scheduling.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Sequelize
- **Authentication:** JWT & Bcrypt
- **File Handling:** Multer

## Features
- **Role-Based Access Control (RBAC):** Principal and Teacher roles.
- **Content Lifecycle:** Pending -> Approved/Rejected.
- **Dynamic Scheduling:** Subject-based rotation with configurable durations.
- **Live Broadcasting:** Public endpoint for students to access current content.

## Setup Instructions

### 1. Prerequisites
- Node.js (v16+)
- PostgreSQL database

### 2. Installation
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
DATABASE_URL=postgres://user:password@localhost:5432/broadcasting_db
JWT_SECRET=your_secret_key
```

### 4. Run Application
```bash
npm run dev
```

## API Documentation

### Auth
- `POST /api/auth/register` - Create new user (Role: teacher/principal)
- `POST /api/auth/login` - Login to get JWT token

### Content (Protected)
- `POST /api/content/upload` - (Teacher) Upload content (form-data)
- `GET /api/content/my-content` - (Teacher) View uploaded content status
- `GET /api/content/pending` - (Principal) View content awaiting approval
- `PATCH /api/content/:id/status` - (Principal) Approve/Reject content

### Broadcasting (Public)
- `GET /api/broadcast/live/:teacherId` - Get current active content for a teacher

## Rotation Logic
The system calculates the active content by summing the durations of all approved content for a teacher that falls within the current time window. It then uses the current system minute to determine the offset and selects the corresponding content item.
