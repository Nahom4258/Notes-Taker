# Notes App - Full Stack Application

A complete full-stack notes application with authentication, built with Node.js, Express, MongoDB, React, and TypeScript.

## Features

### Backend
- JWT-based authentication
- Email verification
- Password reset functionality
- Notes CRUD operations with pagination
- Role-based access control (USER/ADMIN)
- Rate limiting & security best practices
- Structured logging

### Frontend
- Modern, minimalist UI with beautiful gradients
- React 19 + TypeScript
- Protected routes
- Responsive design
- Real-time form validation
- Interactive UI components

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for emails

**Frontend:**
- React 19 + TypeScript
- Vite
- React Router
- Axios
- Tailwind CSS
- Lucide Icons

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- SMTP server for emails (e.g., Mailtrap for development)

### Installation

1. Clone the repository and navigate to the project root:
```bash
cd "Notes Taker"
```

2. Install all dependencies (root, backend, and frontend):
```bash
npm run setup
```

### Configuration

3. Configure the backend - Create `backend/.env`:
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/notes-app
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRE=1d
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your-email-username
EMAIL_PASSWORD=your-email-password
EMAIL_FROM=noreply@notesapp.com
CLIENT_URL=http://localhost:3000
```

4. Configure the frontend - `frontend/.env` already created with:
```env
VITE_API_URL=http://localhost:5000
```

### Running the Application

5. Start both backend and frontend with one command:
```bash
npm run dev
```

This will start:
- Backend API on `http://localhost:5000`
- Frontend app on `http://localhost:3000`

### Alternative: Run Separately

If you prefer to run them separately:

**Backend:**
```bash
npm run dev:backend
```

**Frontend:**
```bash
npm run dev:frontend
```

## Available Scripts

From the root directory:

- `npm run setup` - Install all dependencies (root + backend + frontend)
- `npm run dev` - Run both backend and frontend concurrently
- `npm run dev:backend` - Run only backend
- `npm run dev:frontend` - Run only frontend
- `npm run build:frontend` - Build frontend for production

## Project Structure

```
Notes Taker/
├── backend/
│   ├── src/
│   │   ├── config/          # Database & environment config
│   │   ├── middleware/      # Auth, admin, rate limiting
│   │   ├── models/          # Mongoose models
│   │   ├── controllers/     # Business logic
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utilities (email, jwt, logger)
│   │   └── app.js           # Express app
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # API & utilities
│   │   ├── App.tsx          # Main app
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   └── .env.example
│
├── documentation.md         # Full system documentation
├── package.json            # Root package with run scripts
└── README.md               # This file
```

## API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/verify/:token` - Verify email
- `POST /auth/request-reset` - Request password reset
- `POST /auth/reset-password` - Reset password

### Notes (Protected)
- `GET /notes?page=1&limit=10` - Get paginated notes
- `POST /notes` - Create new note
- `GET /notes/:id` - Get single note
- `PUT /notes/:id` - Update note
- `DELETE /notes/:id` - Delete note

## Usage Flow

1. **Sign Up**: Create an account at `/signup`
2. **Verify Email**: Click the verification link in your email
3. **Login**: Sign in at `/login` with your credentials
4. **Create Notes**: Click "New Note" to create notes
5. **Manage Notes**: Edit or delete notes from the notes list
6. **Navigate**: Use pagination to browse through your notes

## Development

### Backend Development
```bash
cd backend
npm run dev
```
The server will restart automatically on file changes (nodemon).

### Frontend Development
```bash
cd frontend
npm run dev
```
The app will hot-reload on file changes (Vite HMR).

## Database Setup

### Local MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```

### MongoDB Atlas (Cloud)
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Update `MONGODB_URI` in `backend/.env`

## Email Setup (Development)

For development, use [Mailtrap](https://mailtrap.io/):
1. Sign up for free account
2. Get SMTP credentials from your inbox
3. Update email config in `backend/.env`

## Production Build

Build the frontend for production:
```bash
npm run build:frontend
```

The built files will be in `frontend/dist/`.

## Security Notes

- Never commit `.env` files
- Change `JWT_SECRET` to a secure random string
- Use strong passwords
- Enable HTTPS in production
- Keep dependencies updated

## Troubleshooting

### Port already in use
If ports 3000 or 5000 are in use:
- Change `PORT` in `backend/.env`
- Change `server.port` in `frontend/vite.config.ts`
- Update `VITE_API_URL` in `frontend/.env`

### MongoDB connection error
- Check if MongoDB is running
- Verify `MONGODB_URI` in `backend/.env`
- Check network connectivity for Atlas

### Email not sending
- Verify SMTP credentials
- Check email service is not blocking
- Review logs in backend console

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC

## Support

For issues and questions, please check the documentation in `documentation.md` or create an issue in the repository.
