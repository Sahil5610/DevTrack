# AI Development Experience — Code0

## Overview

During the development of DevTrack, I used the Code0
VS Code extension with OpenAI Codex CLI as its AI
provider.

Code0 assisted me with implementation planning,
code development, and verification. I reviewed
the generated code to understand its functionality
and independently tested the implemented features.

## Activity 1: Express.js Server and REST API Development

### Objective

Create the initial Express.js backend with middleware
and health check endpoints.

### Code0 Assistance

- Inspected the existing project structure and dependencies.
- Generated an implementation plan for the Express server.
- Implemented ES module imports, environment variables,
  CORS, and JSON parsing middleware.
- Created GET / and GET /api/health endpoints.

### Challenges Encountered

- Encountered Windows CLI launcher and sandbox
  configuration issues while integrating Codex with Code0.
- Automated localhost HTTP testing was blocked by
  sandbox network restrictions.
- Configured the elevated Windows sandbox while
  retaining security protections.

### Independent Verification

- Reviewed the generated server.js implementation.
- Started the backend using npm run dev.
- Manually tested both API endpoints outside the sandbox.
- Confirmed that the Express server was running on port 5000.
- Subsequently verified MongoDB connectivity during
  database integration.

### Final Outcome

Successfully implemented a functional Express
server with JSON response endpoints and
middleware configuration.

## Activity 2: Mongoose Schema and Model Development

### Objective

Design a structured MongoDB model for storing
development issues with appropriate validation.

### Code0 Assistance

- Assisted with developing the Mongoose Issue schema.
- Defined field types and required field validation.
- Implemented enum restrictions and default values.
- Configured automatic timestamps.

### Independent Verification

- Tested missing required fields.
- Confirmed that invalid priority values were rejected.
- Verified that valid issue documents passed validation.
- Confirmed default status, priority and assignee values.
- Identified a validateSync() deprecation warning
  during independent testing.

### Final Outcome

Successfully validated the Issue schema against
invalid and valid input data. All tested validation
rules and default values behaved as expected.




## Activity 3: CRUD API Development and Testing

### Objective
Implement REST APIs for creating, retrieving,
updating and deleting development issues.

### Code0 Assistance
- Generated an implementation plan for CRUD APIs.
- Assisted with drafting CRUD controllers and API route integration.
- Reviewed controller implementation and proposed input validationand error-handling improvements.
- Added MongoDB ObjectId validation.
- Implemented field allowlisting for updates.
- Added reusable error handling functions.
- Performed a security review of update operations.
- Prepared manual API test cases.

### Independent Verification
- Tested CRUD endpoints using Postman.
- Verified successful database operations.
- Tested invalid priority and MongoDB IDs.
- Confirmed deleted issues were no longer available.
- Identified and corrected request body handling
  and controller export issues.

### Final Outcome
Implemented functional CRUD APIs with input
validation and appropriate HTTP status codes.

Exported the Postman collection for reproducible
API testing.


## Activity 4: React Dashboard Development

### Objective

Develop a responsive dashboard and reusable frontend
components connected to the DevTrack backend.

### Code0 Assistance

- Inspected existing React, Tailwind and API service files.
- Prepared a structured frontend implementation plan.
- Created reusable layout and navigation components.
- Implemented statistics cards and Recharts visualizations.
- Integrated statistics and recent issues APIs.
- Added loading, empty, error and retry states.
- Configured React Router navigation.

### Challenges Encountered

PowerShell blocked npm.ps1 during build verification.
The build was subsequently executed using Command
Prompt without changing the system execution policy.

### Independent Verification

- Production build passed.
- Lint passed without warnings.
- Manual browser and live API verification:
  [Record actual results after testing.]

### Final Outcome

Implemented the responsive dashboard and reusable
frontend architecture. Production compilation and
lint checks completed successfully.

## Activity 5: Final Engineering Review, Debugging and Refactoring

### Objective

Perform a comprehensive engineering review of DevTrack to improve code quality, application reliability, security, maintainability and accessibility before final submission.

### How Code0 Helped

I used the Code0 VS Code extension to review the existing MERN application and prepare a structured implementation plan on the `dev` branch. After reviewing and approving the plan, I used Code0 to identify and resolve confirmed implementation issues.

The review covered:

- Firebase authentication and backend token verification.
- Registered developer assignment and UID validation.
- Express error handling and CORS configuration.
- MongoDB schemas and queries.
- Comment ownership authorization.
- React component functionality and accessibility.
- Environment configuration and credential security.

### Issues Identified and Resolved

| Issue | Resolution |
|---|---|
| Incomplete assignment resolver | Corrected the unfinished resolver and consolidated assignment logic into a reusable utility. |
| Duplicate assignment handling | Updated the issue controller to reuse the shared resolution logic. |
| Backend tests did not reliably report failures | Improved the automated regression tests and failure reporting. |
| Unrestricted CORS configuration | Introduced configurable allowed origins through environment variables. |
| Inconsistent API error handling | Improved Express error responses. |
| Discussions filtering issue | Fixed selected issue handling when filtering discussions. |
| Comment interaction and accessibility issues | Improved comment controls and keyboard interaction. |
| Due-date display issue | Corrected date presentation. |

### Development Challenges and Resolution

During verification, Windows PowerShell blocked the npm PowerShell launcher because of its execution policy.

I directed Code0 to use the Windows `npm.cmd` launcher instead. This allowed verification to proceed without modifying the operating system's execution policy.

### Code0 Verification Results

| Verification | Result |
|---|---|
| Frontend lint | Passed |
| Isolated production build | Passed — 2,941 modules transformed |
| Backend automated tests | 5/5 passed |
| Node.js test runner | 5/5 passed |
| Backend JavaScript syntax checks | Passed |
| Git diff validation | Passed |
| Google authentication reference review | Passed |

### Independent Verification

The Code0-generated implementation plan and review report were examined before accepting the changes. Independent local command execution and manual regression testing are required to confirm the application's live functionality.

### Final Outcome

Code0 completed all four approved engineering review tasks. The review modified 13 files, with 209 insertions and 148 deletions, while preserving the application's existing design and core functionality.

The final implementation improved code structure, assignment validation, error handling, testing and accessibility. All automated checks performed during the Code0 review passed.

### Known Limitations

- The automated review did not verify live Firebase or MongoDB integration.
- Browser-based regression testing must be performed separately.
- Production CORS origins must be configured during deployment.
- The isolated build reported a Vite environment configuration deprecation warning.
- Discussions use request-based updates rather than real-time WebSocket communication.
- DevTrack uses a shared demonstration workspace rather than advanced organization-level access control.

No private credentials or authentication tokens were accessed during the review.