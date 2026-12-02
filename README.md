# FORGE — Project & Task Management Workspace

> Web Development 3 Capstone — complete full-stack application

## A. Problem Statement

Student teams and small project groups often manage work across chats, spreadsheets and scattered notes. This makes ownership, deadlines and progress difficult to track. **FORGE** provides one focused workspace where users can create projects, break them into tasks, assign ownership and move work through a clear delivery workflow.

**Target users:** students, student teams, freelancers and small project teams.

**Real-world use case:** a team can create a project, record its priority/status, add tasks and update task progress from `todo` → `in-progress` → `review` → `done` while viewing aggregate progress on a dashboard.

## B. Solution & Technology Stack

### Core features
- JWT-based registration/login authentication
- Protected frontend routes
- Role-ready user model (`user`, `admin`)
- Dashboard KPI statistics
- Project CRUD
- Project-level task management
- Task status and priority workflow
- Responsive professional UI
- RESTful APIs
- MongoDB persistence through Mongoose
- Input validation and centralized authentication middleware
- Seeded demo data for presentation

### Technology stack
| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + Vite | Component-based UI |
| Routing | React Router | Client-side navigation/protected pages |
| HTTP | Axios | REST API communication |
| UI | CSS + Lucide React | Responsive interface and icons |
| Backend | Node.js + Express | REST API/server |
| Database | MongoDB + Mongoose | Persistent data and schemas |
| Authentication | JWT + bcrypt | Secure login/session tokens |
| Validation | express-validator | Request validation |
| Development | Nodemon + Concurrently | Development workflow |

## C. How to Run the Application

### Prerequisites
- Node.js 18+ (20+ recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Git

### 1. Clone
```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd FORGE
```

### 2. Install
```bash
npm install
npm run install:all
```

### 3. Configure backend
Copy `backend/.env.example` to `backend/.env` and configure:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/forge
JWT_SECRET=use_a_long_random_secret_here
CLIENT_URL=http://localhost:5173
```

For Atlas, replace `MONGO_URI` with your Atlas connection string.

### 4. Seed demo data
```bash
npm --prefix backend run seed
```

Demo account:
- Email: `demo@forge.dev`
- Password: `Demo@123`

Admin seed account:
- Email: `admin@forge.dev`
- Password: `Admin@123`

### 5. Start the application
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API health: http://localhost:5000/api/health

## D. Actors / User Roles

### User
- Register and log in
- View dashboard metrics
- Create projects
- View projects available to them
- Update project information
- Create and manage project tasks
- Change task workflow status

### Admin
- Same project/workspace capabilities as a normal user
- Role is stored in the database and can be used for administrative extensions
- The authentication layer exposes the role for authorization-aware frontend/backend expansion

## E. Actor-Wise API Documentation

### Actor: Public / Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register account | No |
| POST | `/api/auth/login` | Authenticate user and receive JWT | No |
| GET | `/api/health` | Check API availability | No |

**Register request**
```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "Demo@123"
}
```

**Login request**
```json
{
  "email": "demo@example.com",
  "password": "Demo@123"
}
```

**Login response**
```json
{
  "success": true,
  "data": {
    "token": "JWT_TOKEN",
    "user": {
      "id": "USER_ID",
      "name": "Demo User",
      "email": "demo@example.com",
      "role": "user"
    }
  }
}
```

### Actor: User / Admin

All endpoints below require:
```http
Authorization: Bearer <JWT_TOKEN>
```

#### Profile
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/auth/me` | Return authenticated user |

#### Dashboard
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/dashboard` | Return project/task KPIs |

**Example response**
```json
{
  "success": true,
  "data": {
    "stats": {
      "projects": 2,
      "activeProjects": 1,
      "tasks": 6,
      "completedTasks": 3,
      "reviewTasks": 1
    }
  }
}
```

#### Projects
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects` | List accessible projects |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/:id` | Get project + tasks |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete owned project |

**POST `/api/projects`**
```json
{
  "name": "Campus Marketplace",
  "description": "A marketplace for students.",
  "status": "active",
  "priority": "high",
  "dueDate": "2026-12-15"
}
```

#### Tasks
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks; supports `?project=` and `?status=` |
| POST | `/api/tasks` | Create a task in an accessible project |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

**POST `/api/tasks`**
```json
{
  "title": "Prepare presentation",
  "description": "Finalize slides and demo flow.",
  "status": "todo",
  "priority": "high",
  "project": "PROJECT_ID"
}
```

**Expected response**
```json
{
  "success": true,
  "data": {
    "_id": "TASK_ID",
    "title": "Prepare presentation",
    "status": "todo",
    "priority": "high"
  }
}
```

## Folder Structure
```text
FORGE/
├── backend/
│   ├── src/
│   │   ├── config/       # MongoDB connection
│   │   ├── middleware/   # JWT/auth middleware
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # REST API routes
│   │   ├── utils/        # Demo seed
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
├── package.json
└── README.md
```

## Evaluation / Demo Flow

1. Open `/login` and use the demo account.
2. Show the responsive dashboard and KPI cards.
3. Open **Projects** and create a project live.
4. Open the project and add tasks.
5. Change task status to demonstrate the workflow.
6. Refresh the page to demonstrate MongoDB persistence.
7. Open the README and explain the documented REST endpoints and actor responsibilities.

## Security Notes
- Passwords are hashed using bcrypt before persistence.
- Authentication uses signed JWTs.
- Protected routes reject missing/invalid tokens.
- Project access is checked against project ownership/membership.
- Secrets and database URLs are kept in `.env` and excluded from source control.

## Production Deployment

The backend can be deployed to Render/Railway/Fly.io with a MongoDB Atlas database. The frontend can be deployed to Netlify/Vercel. Set the frontend API base URL to the deployed backend URL and configure CORS through `CLIENT_URL`.
