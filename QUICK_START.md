# Quick Start Guide

Get the Notes App running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm run setup
```

This installs all dependencies for root, backend, and frontend.

## Step 2: Configure Backend

Create `backend/.env` file:

```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with minimum required config:

```env
MONGODB_URI=mongodb://localhost:27017/notes-app
JWT_SECRET=your-secret-key-here-change-this
```

**Optional email config** (for email verification):
```env
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your-mailtrap-username
EMAIL_PASSWORD=your-mailtrap-password
```

## Step 3: Start MongoDB

Make sure MongoDB is running:

```bash
mongod
```

Or use MongoDB Atlas (cloud) - just update the `MONGODB_URI` with your connection string.

## Step 4: Run the App

From the root directory:

```bash
npm run dev
```

This starts both:
- 🚀 Backend API: `http://localhost:5000`
- 💻 Frontend App: `http://localhost:3000`

## Step 5: Use the App

1. Open `http://localhost:3000` in your browser
2. Click **Sign up** to create an account
3. Login with your credentials
4. Start creating notes!

## Quick Commands

| Command | Description |
|---------|-------------|
| `npm run setup` | Install all dependencies |
| `npm run dev` | Run both backend & frontend |
| `npm run dev:backend` | Run only backend |
| `npm run dev:frontend` | Run only frontend |

## Troubleshooting

### "Port 5000 already in use"
Change the port in `backend/.env`:
```env
PORT=5001
```
Then update `frontend/.env`:
```env
VITE_API_URL=http://localhost:5001
```

### "Cannot connect to MongoDB"
Make sure MongoDB is running or check your `MONGODB_URI`.

### Email verification not working
Email verification is optional. You can:
1. Skip verification for development by modifying the backend code
2. Set up Mailtrap for testing emails
3. Use a real SMTP server

## What's Next?

- Read the full `README.md` for detailed information
- Check `documentation.md` for system architecture
- Explore the API endpoints
- Customize the UI theme in `frontend/src/index.css`

Happy coding! 🎉
