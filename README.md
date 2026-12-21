# DevTrack — Developer Issue Management System

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6FF?style=flat&logo=tailwindcss&logoColor=white)

## Overview

DevTrack is a full-stack developer issue management and
collaboration application built using the MERN stack.

It helps developers organize software issues, track bugs,
assign tasks, monitor development progress and collaborate
through issue-based discussions within a centralized workspace.

The project was developed as part of the Frigga Cloud
Software Developer Intern technical assessment.

## Problem Statement

Software development teams often need to manage multiple
bugs, feature requests and development tasks simultaneously.

Without a centralized system, tracking issue progress,
assigning responsibilities and communicating updates
can become difficult.

DevTrack addresses this problem by providing a unified
platform for issue tracking, development analytics,
task assignment and collaboration.

## Application Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Issue Management

![Issues](docs/screenshots/issues.png)

### Create Issue

![Create Issue](docs/screenshots/create-issue.png)

### Kanban Board

![Kanban Board](docs/screenshots/kanban.png)

### Issue Details and Comments

![Issue Details](docs/screenshots/issue-details.png)

### Discussions

![Discussions](docs/screenshots/discussions.png)

### Login

![Login](docs/screenshots/login.png)

### Registration

![Registration](docs/screenshots/register.png)

## Features

### Authentication

- User registration and login using Firebase Authentication.
- Email and password authentication.
- Firebase session management.
- Protected frontend routes.
- Backend Firebase ID token verification.
- User profile display and logout functionality.

### Issue Management

- Create, view, update and delete development issues.
- Categorize issues as Bug, Feature, Improvement or Task.
- Set issue priority and status.
- Assign issues to registered Firebase developers.
- Set optional due dates.
- View detailed issue information.
- Validate developer assignments using Firebase UIDs.

### Search and Filtering

- Search issues by title and description.
- Filter by status, priority and category.
- Clear applied filters.
- Retrieve matching issues through backend APIs.

### Dashboard

- Total issue count.
- Open, in-progress and resolved issue counts.
- Issue resolution rate.
- Status distribution chart.
- Priority distribution chart.
- Recent issues.

### Kanban Board

- Organize issues into status-based columns.
- Visualize development progress.
- Update issue status.
- Persist status changes in MongoDB.

### Collaboration

- Issue-based comments and discussions.
- Dedicated Discussions page.
- Display comment authors and timestamps.
- Author-only comment deletion.
- Search issue discussions.
- Refresh discussions to retrieve new comments.

### Validation and Error Handling

- Required field validation.
- MongoDB ObjectId validation.
- Enum-based field restrictions.
- Firebase developer UID validation.
- Authentication middleware.
- Field allowlisting for update operations.
- Consistent JSON error responses.
- Loading, empty, error and retry states.

## Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Firebase Authentication, Firebase Admin SDK |
| Routing | React Router |
| API Communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| API Testing | Postman |
| Version Control | Git, GitHub |
| AI Development | Code0, OpenAI Codex CLI |

## Application Architecture

DevTrack follows a modular full-stack architecture that
separates frontend presentation, backend business logic,
authentication and database operations.

```mermaid
flowchart TD
    A[React Frontend]
    B[Firebase Authentication]
    C[Express REST API]
    D[Authentication Middleware]
    E[Controllers and Utilities]
    F[Mongoose Models]
    G[(MongoDB)]
    H[Firebase Admin SDK]

    A -->|Registration and Login| B
    B -->|Firebase ID Token| A

    A -->|Axios HTTP Requests| C

    C --> D
    D -->|Verify Token| H
    D -->|Authenticated Request| E

    E -->|Resolve Registered Developers| H
    E --> F
    F --> G
```

### Authentication Workflow

1. Users register or log in using Firebase Authentication.
2. Firebase generates an authentication ID token.
3. Axios attaches the token to protected API requests.
4. Express middleware verifies the token using Firebase Admin SDK.
5. Authenticated requests continue to the appropriate controller.
6. MongoDB stores and retrieves application data.
7. The frontend displays the API response.

### Database Design

MongoDB stores development issues containing:

- Issue title and description.
- Project name.
- Category, priority and status.
- Assigned developer name and Firebase UID.
- Optional due date.
- Embedded discussion comments.
- Creation and update timestamps.

Firebase Authentication manages user identities and
authentication credentials.

Passwords are not stored in MongoDB.

## Project Structure

```text
DevTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── test-models.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   ├── code0-usage.md
│   └── DevTrack API.postman_collection.json
│
├── .gitignore
└── README.md
```

## REST API Endpoints

### General Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API welcome response |
| GET | `/api/health` | Health check |

### Issue Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/issues` | Create an issue |
| GET | `/api/issues` | Retrieve all issues |
| GET | `/api/issues/:id` | Retrieve an issue |
| PUT | `/api/issues/:id` | Update an issue |
| DELETE | `/api/issues/:id` | Delete an issue |

### Statistics and Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Dashboard statistics |
| GET | `/api/users` | Registered developers |

### Comment Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/issues/:id/comments` | Retrieve comments |
| POST | `/api/issues/:id/comments` | Add a comment |
| DELETE | `/api/issues/:id/comments/:commentId` | Delete own comment |

### Authentication Requirements

All issue, statistics, user and comment endpoints require
a valid Firebase ID token.

```http
Authorization: Bearer <firebase-id-token>
```

The root and health check endpoints are publicly accessible.

## Installation and Setup

### Prerequisites

Ensure the following are installed or configured:

- Node.js and npm
- Git
- MongoDB Community Server or MongoDB Atlas
- Firebase project
- Visual Studio Code or another code editor

The project was developed using Node.js v24.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sahil5610/devtrack.git
cd devtrack
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm ci
```

### Step 3: Configure Backend Environment Variables

Create a `.env` file inside the backend directory.

Use `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack
GOOGLE_APPLICATION_CREDENTIALS=./firebase-service-account.json
CORS_ORIGINS=http://localhost:5173
```

Use the MongoDB environment variable specified in the
actual backend database configuration.

For local development, ensure the MongoDB service is running.

### Step 4: Configure Firebase Authentication

1. Open the Firebase Console.
2. Create a Firebase project.
3. Register a web application.
4. Enable Email/Password authentication.
5. Configure localhost as an authorized domain when needed.
6. Copy the Firebase web application configuration.
7. Open Project Settings and navigate to Service Accounts.
8. Generate a Firebase Admin service account key.
9. Store the key securely.
10. Configure its path in `GOOGLE_APPLICATION_CREDENTIALS`.

Firebase Console:

https://console.firebase.google.com/

The Firebase Admin service account key must only be
accessible to the backend.

Never commit private credentials to GitHub.

### Step 5: Install Frontend Dependencies

Navigate to the frontend directory from the project root:

```bash
cd frontend
npm ci
```

### Step 6: Configure Frontend Environment Variables

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your Firebase
web application configuration.

Use the same Firebase project for the frontend
and backend authentication configuration.

## Running the Application

Open two separate terminals from the project root.

### Terminal 1 — Backend

```bash
cd backend
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Register a new account and begin using DevTrack.

## Application Workflow

1. Register or log in.
2. View development statistics on the dashboard.
3. Create a new development issue.
4. Assign the issue to a registered developer.
5. Set the issue priority, category and due date.
6. Track issue progress using the Kanban board.
7. Open issue details to view or post comments.
8. Collaborate through the Discussions page.
9. Update the issue status when work is completed.

## Testing and Validation

DevTrack includes automated backend regression tests
and a Postman collection for REST API testing.

### Backend Automated Tests

Run from the project root:

```bash
node --test backend/test-models.js
```

### Frontend Lint

```bash
npm --prefix frontend run lint
```

### Frontend Production Build

```bash
npm --prefix frontend run build
```

### API Testing Using Postman

Import the supplied Postman collection:

[DevTrack Postman Collection](docs/DevTrack%20API.postman_collection.json)

Configure the collection variables:

- `base_url`: http://localhost:5000/api
- `issue_id`: Existing MongoDB issue ID
- `comment_id`: Existing comment ID

For protected requests, provide a valid Firebase ID
token using Bearer Token authorization.

Keep authentication tokens in local secret storage.

Do not include active tokens in exported collections
or public repositories.

### Automated Verification Results

The final Code0 engineering review reported:

- Backend automated tests: 5/5 passed.
- Node.js test runner: 5/5 passed.
- Frontend lint: Passed.
- Isolated production build: Passed.
- Backend JavaScript syntax validation: Passed.
- Git diff validation: Passed.

Live Firebase and MongoDB integration tests are
separate from offline automated verification.

## Security Practices

The following security practices are implemented:

- Firebase ID token verification.
- Protected frontend and backend routes.
- Developer UID validation.
- Comment ownership authorization.
- Input validation and field allowlisting.
- Configurable CORS origins.
- Environment-based application configuration.
- Private credentials excluded through `.gitignore`.
- Generic server error responses.
- No password storage in MongoDB.

DevTrack is designed as a shared demonstration workspace,
not a production multi-tenant enterprise system.

## AI Development Experience — Code0

During the development of DevTrack, I used the Code0
VS Code extension with OpenAI Codex CLI as its AI provider.

Code0 assisted with implementation planning,
component development, API creation, debugging,
security review and refactoring.

### Activity 1: Express Server Development

Code0 assisted with the initial Express server,
environment variable configuration, middleware
and API health endpoints.

### Activity 2: Mongoose Schema Development

Code0 assisted with designing the Issue schema,
required field validation, enum restrictions,
default values and timestamps.

### Activity 3: CRUD API Development

Code0 assisted with drafting REST API controllers,
ObjectId validation, field allowlisting,
error handling and security review.

### Activity 4: React Dashboard Development

Code0 assisted with responsive layouts, reusable
components, statistics cards, charts, navigation
and live API integration.

### Activity 5: Final Engineering Review

Code0 reviewed:

- Firebase authentication.
- Backend token verification.
- Developer assignment validation.
- MongoDB schemas and queries.
- Comment ownership.
- React component functionality.
- API error handling.
- Accessibility.
- Credential and environment configuration.

The final engineering review modified 13 files
and completed all four approved review tasks.

All automated verification checks performed
during the review passed.

### Detailed AI Development Documentation

The detailed development activities, challenges,
verification results and final outcomes are documented in:

[Code0 Usage Documentation](docs/code0-usage.md)

I also used ChatGPT for conceptual explanations,
development guidance and troubleshooting.

## Known Limitations

- The application currently uses a shared demonstration workspace.
- All authenticated users can manage shared issues.
- Registered display names are visible to authenticated users.
- Email verification is omitted for demonstration convenience.
- Comments are limited to 100 per issue.
- Discussions use request-based updates rather than WebSockets.
- Organization-level permissions are not implemented.
- Stored developer names do not automatically update after
  Firebase profile name changes.
- The application requires Firebase configuration and a
  MongoDB connection to run locally.

## Future Enhancements

- Multiple organization workspaces.
- Role-based access control.
- Real-time discussions using WebSockets.
- Email and in-app notifications.
- Issue activity history.
- Advanced reporting and analytics.
- User profile management.
- Cloud deployment.

## Author

**Sahil Tamboli**

B.E. Artificial Intelligence and Data Science

Dr. D. Y. Patil Institute of Technology, Pimpri

GitHub: [Sahil5610](https://github.com/Sahil5610)

---

Developed as part of the Frigga Cloud
Software Developer Intern technical assessment.