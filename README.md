# Student Task Manager

A full-stack MERN academic project for managing daily student tasks. The original React and Express source was recovered from the March 2026 academic project archive. The portfolio copy retains the original design and includes a documented repair to the status update endpoint.

## Features

- Create tasks with a title, description and Low, Medium or High priority.
- Retrieve and display tasks stored in MongoDB.
- Mark tasks as completed and delete tasks.
- Priority-colored cards and a dark theme.

## Architecture

```mermaid
flowchart LR
    A[React client] -->|REST JSON| B[Express / Node.js]
    B -->|Mongoose| C[(MongoDB)]
```

## Original project screenshots

These are historical screenshots from the original academic presentation, not fresh test evidence of the repaired version.

![Original project with tasks](screenshots/original-task-manager.png)

![Original empty form](screenshots/original-empty-form.png)

## Run locally

Prerequisites: Node.js 20.19+ (Node 22 LTS recommended), npm, and a running local MongoDB service on port 27017. MongoDB Compass is a GUI, not a database server. Dependencies are pinned in the recovered lockfiles; install them instead of uploading `node_modules`.

In terminal 1, from the repository root:

```bash
npm ci
node server/server.js
```

The default database is `taskmanager_portfolio`, to avoid modifying your old academic database. Set the `MONGODB_URI` environment variable before starting if a different test database is needed. Never commit a connection string containing credentials.

In terminal 2, from the repository root:

```bash
cd client
npm ci
npm start
```

Open http://localhost:3000. The API runs at http://127.0.0.1:5000. Both are for local development, not public deployment.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /tasks | List tasks |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Change status (Pending or Completed) |
| DELETE | /tasks/:id | Delete a task |

## Testing checklist

1. Add a task with a title, description and priority.
2. Refresh and verify the task remains.
3. Click Done and refresh; verify the completed styling remains.
4. Delete the task and refresh; verify it is removed.

Run the client smoke test with `cd client` then `npm test -- --watchAll=false`.

## Portfolio maintenance changes

- Added the missing PUT route used by the original Done button.
- Added basic client API error reporting and local API origin restrictions.
- Changed the default database to an isolated portfolio database, with an environment variable override. The server waits for a successful connection and listens on loopback.
- Replaced the default Create React App starter test and browser page title.
- Removed dependency folders and IDE metadata; preserved original dependency lockfiles.

The recovered backend was syntax-checked. Live database, browser, dependency install and client test verification are pending. No claim of deployment or full production security is made. Authentication, editing task details, searching, and deadline reminders are future work. The original academic submission was a group project; publish only with appropriate permission and credit.
