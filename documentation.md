---

# 🧠 **LLM System Documentation – Notes App**

This document describes the full architecture of the Notes App at a level designed for LLMs and multi-agent systems. It specifies backend structure, frontend structure, conventions, naming rules, and expected behavior.

---

# =======================================

# 1. **Overview**

# =======================================

The Notes App is a full-stack CRUD application consisting of:

* **Backend:** Node.js + Express + MongoDB (Mongoose ORM)
* **Frontend:** React + ShadCN UI + Axios (or React Query)
* **Auth:** JWT-based
* **Security:** Bcrypt hashing, rate limiting, CORS
* **Features:** Authentication, email verification, reset password, notes CRUD, roles, logging, pagination.

The system should behave as a typical SaaS application with:

* Consistent API responses
* Role-based access
* Full error handling
* Clean folder structure

This document defines how LLMs should extend, maintain, or generate code for this project.

---

# =======================================

# 2. **Backend Documentation – Node/Express**

# =======================================

## 2.1 Folder Structure

```
backend/
 ├── src/
 │   ├── config/
 │   │   ├── db.js
 │   │   └── env.js
 │   ├── middleware/
 │   │   ├── auth.js
 │   │   ├── admin.js
 │   │   └── rateLimiter.js
 │   ├── models/
 │   │   ├── User.js
 │   │   └── Note.js
 │   ├── controllers/
 │   │   ├── authController.js
 │   │   └── noteController.js
 │   ├── routes/
 │   │   ├── authRoutes.js
 │   │   └── noteRoutes.js
 │   ├── utils/
 │   │   ├── email.js
 │   │   ├── jwt.js
 │   │   └── logger.js
 │   └── app.js
 └── server.js
```

---

## 2.2 API Specification

### **Auth Endpoints**

| Method | Route                  | Auth | Description                           |
| ------ | ---------------------- | ---- | ------------------------------------- |
| POST   | `/auth/signup`         | ❌    | Create user + send verification email |
| POST   | `/auth/login`          | ❌    | Login and get JWT                     |
| GET    | `/auth/verify/:token`  | ❌    | Verify email                          |
| POST   | `/auth/request-reset`  | ❌    | Send reset email                      |
| POST   | `/auth/reset-password` | ❌    | Update password                       |

---

### **Notes Endpoints**

| Method | Route        | Auth | Description         |
| ------ | ------------ | ---- | ------------------- |
| POST   | `/notes`     | ✔    | Create a note       |
| GET    | `/notes`     | ✔    | Get paginated notes |
| GET    | `/notes/:id` | ✔    | Get a single note   |
| PUT    | `/notes/:id` | ✔    | Update note         |
| DELETE | `/notes/:id` | ✔    | Delete note         |

Pagination Query:

```
/notes?page=1&limit=10
```

---

### **Roles**

* **USER** → Can manage only their notes
* **ADMIN** → Can view all notes (optional), manage users

---

## 2.3 Request & Response Conventions

### Successful Response:

```json
{
  "success": true,
  "data": {},
  "message": "Optional message"
}
```

### Error Response:

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 2.4 Logging Specification

Each important event generates a log object:

```json
{
  "event": "USER_LOGIN",
  "userId": "123",
  "success": true,
  "timestamp": "ISO"
}
```

---

## 2.5 LLM Guidelines (Backend)

* Always use `async/await`.
* Never return raw errors; wrap them in an error response.
* Validate all input using server-side validation.
* Do not expose password hashes.
* JWT expires in 1 day unless changed.
* Keep controllers thin; move reusable logic to `/utils`.

---

# =======================================

# 3. **Frontend Documentation – React**

# =======================================

## 3.1 Folder Structure

```
frontend/
 ├── src/
 │   ├── components/
 │   │   ├── ui/ (shadcn)
 │   │   └── layout/
 │   ├── pages/
 │   │   ├── auth/
 │   │   │   ├── Login.jsx
 │   │   │   └── Signup.jsx
 │   │   ├── notes/
 │   │   │   ├── NotesList.jsx
 │   │   │   └── NoteEditor.jsx
 │   │   └── admin/
 │   ├── hooks/
 │   │   └── useAuth.js
 │   ├── lib/
 │   │   └── api.js
 │   ├── context/
 │   │   └── AuthContext.jsx
 │   └── App.jsx
```

---

## 3.2 UI Requirements

* Use **ShadCN UI** for all components (input, button, card, dialog).
* Each form must have:

  * Validation
  * Loading state
  * Error messages
  * Disable button when submitting

---

## 3.3 API Layer (Frontend)

All API calls go through a single Axios instance:

```javascript
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // if using cookies
});
```

### Example:

```javascript
api.post("/auth/login", { email, password });
```

---

## 3.4 Page Behavior Conventions

### Login Page

* Validate email + password
* Show toasts on error
* Redirect after login

### Notes List

* Fetch notes with pagination
* Show skeleton loader when fetching
* Show empty state if no notes
* Integrate “Create Note” dialog

### Note Editor

* Rich text optional
* Auto-save optional

---

## 3.5 Navigation Rules

* Unauthenticated users always redirected to `/login`
* Verified users only
* Admins see an extra “Admin” menu item

---

## 3.6 LLM Guidelines (Frontend)

* Always use functional components + hooks
* Use ShadCN UI components for consistency
* Use React Query or Axios + useEffect (your choice)
* Keep state minimal
* Avoid unnecessary global state

---

# =======================================

# 4. **Database Schema**

# =======================================

## 4.1 User Model

```ts
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  role: "USER" | "ADMIN",
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 4.2 Note Model

```ts
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  content: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

# =======================================

# 5. **LLM Rules for This Codebase**

# =======================================

1. Do not modify folder structure unless explicitly requested.
2. When generating new endpoints, follow the existing response format.
3. Use existing utils (email, jwt, logger) instead of reinventing them.
4. Document every new function with JSDoc.
5. Avoid side effects in controllers.
6. Keep code readable, consistent, and modular.

---

# =======================================

# 6. **Future Expansions (Optional)**

LLMs may propose extensions only if asked:

* Tags for notes
* Search
* Trash bin for deleted notes
* File attachments
* Notes sharing

---