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