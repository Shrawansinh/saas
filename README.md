# Real-Time Productivity Management SaaS

A full-stack MERN application with real-time task management, dynamic prioritization, and analytics dashboard.

## Features

- User authentication with JWT
- Task CRUD operations
- Dynamic priority scoring based on deadlines
- Real-time updates with Socket.io
- Analytics dashboard
- Responsive UI with Tailwind CSS

## Tech Stack

- **Frontend**: React.js, Redux Toolkit, RTK Query, Tailwind CSS, Socket.io-client
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (Access + Refresh tokens)

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/saas-db
   JWT_SECRET=your-super-secret-jwt-key
   JWT_REFRESH_SECRET=your-super-secret-refresh-jwt-key
   NODE_ENV=development
   ```

4. Start MongoDB service (if running locally)

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will run on http://localhost:5000

### Frontend Setup

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will run on http://localhost:3000

### Usage

1. Register a new account or login with existing credentials
2. Create tasks with title, description, category, and deadline
3. View tasks sorted by dynamic priority
4. Update task status and see real-time updates
5. Check analytics dashboard for insights

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/refresh

### Tasks
- GET /api/tasks (protected)
- POST /api/tasks (protected)
- PUT /api/tasks/:id (protected)
- DELETE /api/tasks/:id (protected)

### Analytics
- GET /api/analytics (protected)

## Real-time Events

- `task_created`: Emitted when a new task is created
- `task_updated`: Emitted when a task is updated
- `task_deleted`: Emitted when a task is deleted

## Priority Scoring Logic

Tasks are prioritized based on:
- Deadline proximity (closer deadlines = higher priority)
- Overdue status (overdue = highest priority)
- Status (In Progress > Pending)
- Creation time (earlier tasks get slight boost for same priority)

## Project Structure

```
saas/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── services/
│   ├── sockets/
│   ├── server.js
│   └── package.json
└── client/
    ├── src/
    │   ├── app/
    │   ├── features/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── hooks/
    ├── public/
    └── package.json
```