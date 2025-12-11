# Notes App - Backend API

A full-stack CRUD application backend built with Node.js, Express, and MongoDB.

## Features

- JWT-based authentication
- Email verification
- Password reset functionality
- Notes CRUD operations
- Role-based access control (USER/ADMIN)
- Rate limiting
- Security best practices (Helmet, CORS, Bcrypt)
- Structured logging
- Pagination support

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose ORM
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email functionality

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- SMTP server for email (e.g., Mailtrap for development)

### Installation

1. Clone the repository and navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
   - MongoDB connection string
   - JWT secret
   - Email SMTP credentials
   - Client URL

5. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint               | Description                  |
|--------|------------------------|------------------------------|
| POST   | `/auth/signup`         | Register a new user          |
| POST   | `/auth/login`          | Login and get JWT token      |
| GET    | `/auth/verify/:token`  | Verify email address         |
| POST   | `/auth/request-reset`  | Request password reset       |
| POST   | `/auth/reset-password` | Reset password with token    |

### Notes (Protected Routes)

| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| POST   | `/notes`        | Create a new note        |
| GET    | `/notes`        | Get all user's notes     |
| GET    | `/notes/:id`    | Get a specific note      |
| PUT    | `/notes/:id`    | Update a note            |
| DELETE | `/notes/:id`    | Delete a note            |

### Query Parameters for Notes

```
GET /notes?page=1&limit=10
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js           # Database connection
│   │   └── env.js          # Environment configuration
│   ├── middleware/
│   │   ├── auth.js         # JWT authentication
│   │   ├── admin.js        # Admin role check
│   │   └── rateLimiter.js  # Rate limiting
│   ├── models/
│   │   ├── User.js         # User model
│   │   └── Note.js         # Note model
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   └── noteController.js  # Notes logic
│   ├── routes/
│   │   ├── authRoutes.js   # Auth routes
│   │   └── noteRoutes.js   # Notes routes
│   ├── utils/
│   │   ├── email.js        # Email utilities
│   │   ├── jwt.js          # JWT utilities
│   │   └── logger.js       # Logging utilities
│   └── app.js              # Express app setup
└── server.js               # Server entry point
```

## Security Features

- Password hashing with Bcrypt
- JWT token authentication
- Rate limiting on authentication endpoints
- Helmet for security headers
- CORS configuration
- Input validation
- Protected routes

## Development

For development with auto-restart:
```bash
npm run dev
```

For production:
```bash
npm start
```

## Environment Variables

See `.env.example` for all required environment variables.

## License

ISC
