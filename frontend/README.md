# Notes App - Frontend

A modern, minimalist React frontend for the Notes App with authentication and full CRUD functionality.

## Features

- JWT-based authentication with protected routes
- Email verification flow
- Password reset functionality
- Full notes CRUD operations with pagination
- Responsive, minimalist UI with beautiful gradients
- Built with TypeScript for type safety
- Modern UI components using Tailwind CSS
- Smooth transitions and interactive elements

## Tech Stack

- React 19 with TypeScript
- Vite for fast development and building
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- Custom UI components (ShadCN-inspired)
- Lucide React for icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Backend API running (see backend README)

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your backend API URL:
```
VITE_API_URL=http://localhost:5000
```

5. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── label.tsx
│   │   │   ├── textarea.tsx
│   │   │   └── toast.tsx
│   │   └── layout/          # Layout components
│   │       ├── Navbar.tsx
│   │       └── ProtectedRoute.tsx
│   ├── pages/
│   │   ├── auth/            # Authentication pages
│   │   │   ├── Login.tsx
│   │   │   ├── Signup.tsx
│   │   │   ├── VerifyEmail.tsx
│   │   │   ├── RequestReset.tsx
│   │   │   └── ResetPassword.tsx
│   │   └── notes/           # Notes pages
│   │       ├── NotesList.tsx
│   │       └── NoteEditor.tsx
│   ├── context/
│   │   └── AuthContext.tsx  # Authentication state
│   ├── hooks/
│   │   └── useAuth.ts       # Auth hook
│   ├── lib/
│   │   ├── api.ts           # Axios configuration
│   │   └── utils.ts         # Utility functions
│   ├── App.tsx              # Main app with routing
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Features Overview

### Authentication
- **Login**: Email and password authentication with JWT tokens
- **Signup**: User registration with email verification
- **Email Verification**: Token-based email verification flow
- **Password Reset**: Request reset link and update password

### Notes Management
- **Create**: Create new notes with title and content
- **Read**: View all notes with pagination (10 per page)
- **Update**: Edit existing notes
- **Delete**: Remove notes with confirmation
- **Pagination**: Navigate through multiple pages of notes

### UI/UX Features
- Minimalist design with purple and blue gradients
- Responsive layout for all screen sizes
- Loading states for all async operations
- Error handling with user-friendly messages
- Form validation
- Interactive hover effects
- Smooth transitions
- Intuitive navigation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code with ESLint

## API Integration

The frontend communicates with the backend API using Axios. The API base URL is configured in the `.env` file.

### API Endpoints Used

**Auth:**
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/verify/:token` - Verify email
- `POST /auth/request-reset` - Request password reset
- `POST /auth/reset-password` - Reset password

**Notes:**
- `GET /notes?page=1&limit=10` - Get paginated notes
- `POST /notes` - Create new note
- `GET /notes/:id` - Get single note
- `PUT /notes/:id` - Update note
- `DELETE /notes/:id` - Delete note

## Theme

The app uses a custom color scheme with CSS variables:
- Primary: Purple (`hsl(262 83% 58%)`)
- Background gradients: Purple to Blue
- Dark mode support included

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC
