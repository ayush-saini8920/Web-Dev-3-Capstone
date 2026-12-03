# StudyNest — Student Planner & Study Organizer

A full-stack Web Development 3 capstone suitable for a second-year B.Tech student.

## What it does
StudyNest lets a student register, sign in, create and manage study tasks, track deadlines, filter work by subject/status/priority, and view a progress summary.

## Concepts used (matching the reference capstone's learning level)
- React components, props, hooks, forms and conditional rendering
- Vite frontend tooling
- Node.js and Express REST API
- MongoDB and Mongoose schemas, validation, indexes and aggregation
- MVC folders: models, controllers and routes
- Registration/login with bcrypt password hashing
- JWT access/refresh tokens and protected routes
- Role middleware (optional admin overview)
- Search, filtering, sorting and pagination
- Central error middleware and async handler
- EventEmitter application events
- Postman collection

## Setup
Requirements: Node.js 18+, npm, and MongoDB local service or MongoDB Atlas.

### Backend
```bash
cd backend
npm install
```
Copy `backend/.env.example` to `backend/.env`. Set `MONGODB_URI`, `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` to your own values. Example local URI:
`mongodb://127.0.0.1:27017/studynest_db`

Start:
```bash
npm run dev
```
API health: `http://localhost:5000/api/health`

### Frontend (open a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally `http://localhost:5173`. The default API URL is `http://localhost:5000/api`. Optional `frontend/.env`:
`VITE_API_URL=http://localhost:5000/api`

### Optional admin account
Register normally first. To promote your own account:
```bash
cd backend
npm run make-admin -- your-email@example.com
```
Students can only access and change their own tasks. Admin role is used only for `/api/admin/overview`.

## Main endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API status |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh` | Rotate tokens |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/users/me` | Current profile |
| GET | `/api/tasks` | List/search/filter/sort/page own tasks |
| GET | `/api/tasks/:id` | Read one task |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/summary` | Personal aggregation report |
| GET | `/api/admin/overview` | Admin-only counts |

Task fields: `title`, `subject`, `description`, `dueDate`, `priority` (Low/Medium/High), `status` (Pending/In Progress/Completed), `estimatedMinutes`.

Protected requests use `Authorization: Bearer ACCESS_TOKEN`.

## Suggested demo
1. Register a student account.
2. Add a few tasks for different subjects.
3. Search for a task and try filters.
4. Edit a task and mark it completed.
5. Delete a task and explain the summary.
6. Explain React → Express API → Mongoose → MongoDB.

`.env` and `node_modules` are intentionally not included. Install dependencies separately in both folders. This is an academic learning project, not a production student information system.
