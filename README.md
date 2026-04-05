# Task Management System

A responsive task management web application built using Next.js (App Router) and TypeScript.
This application connects with a backend API to handle authentication and task operations.

---

## Features

### Authentication

* User login and registration
* JWT-based authentication
* Access token stored in localStorage
* Automatic token refresh using refresh token
* Protected routes

---

### Task Dashboard

* Display tasks list
* Create new tasks
* Update existing tasks
* Delete tasks
* Toggle task completion
* Search tasks by title
* Filter tasks (All / Active / Completed)

---

### UX & Performance

* Responsive design (mobile + desktop)
* Toast notifications for actions
* Optimistic UI updates using React Query
* API error handling

---

## Tech Stack

* Next.js (App Router)
* TypeScript
* Axios
* React Query
* Tailwind CSS
* react-hot-toast

---

## Project Structure

```
src/
 ├── app/
 ├── components/
 ├── services/
 ├── lib/
 ├── hooks/
 ├── types/
```

---

## Setup Instructions

### 1. Clone Repository

```
git clone <your-frontend-repo-url>
cd task-manager-web
```

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

### 4. Run Application

Development:

```
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

## API Integration

This frontend connects to the backend API.

Make sure backend is running on:

```
http://localhost:5000
```

---

## Authentication Flow

* Login → Receive access + refresh token
* Access token used in API calls
* On 401 → automatically refresh token
* If refresh fails → user is logged out

---

## Key Concepts Implemented

* Axios interceptors for token handling
* Token-based authentication flow
* React Query for server state management
* Clean and scalable folder structure
* Reusable API service layer

---

## Future Improvements

* Drag and drop task ordering
* Dark mode
* Role-based access
* Pagination UI improvements
* Deployment

---

## Author

Himanshu Tyagi

---

## Notes

This project demonstrates frontend integration with a backend including authentication, API handling, and state management.
