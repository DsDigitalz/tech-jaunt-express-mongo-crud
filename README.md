# Express + MongoDB CRUD API (Todo App)

A simple CRUD (Create, Read, Update, Delete) application built using **Express** and **MongoDB** with **Mongoose**.  
The app demonstrates environment variable management using **dotenv**, request logging with **Morgan**, and a clear folder structure for maintainable code.

This project was created to fulfill an assignment requirement for a basic, functional CRUD API.

---

## Features

- **Create, Read, Update, Delete** operations for `todos`
- **MongoDB connection** via environment variables
- **Morgan** middleware for request logging
- **CORS** enabled
- JSON body parsing
- Clean and scalable folder structure
- Fully documented for easy setup

---

## Folder Structure & Rationale

project-root/
│ server.js # Main Express server
│ package.json # Project metadata & dependencies
│ .gitignore # Ignore node_modules and .env
│ .env.example # Example environment variables
│ README.md # Project documentation
├── config/
│ └── db.js # MongoDB connection setup
├── models/
│ └── Todo.js # Mongoose schema for todos
├── controllers/
│ └── todoController.js # CRUD logic
└── routes/
└── todos.js # Express routes for /api/todos

**Rationale:**

- **config/** isolates DB connection logic.
- **models/** keeps Mongoose schemas organized.
- **controllers/** separates business logic from routing.
- **routes/** keeps route definitions clean.  
  This structure is standard for Express apps and scales well for larger projects.

---

## Environment Variables

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

## Run the Application Locally

- Install dependencies:

- npm install

- Start server in development mode:

-npm run dev

Or in production mode:

- npm start

Server runs at:

- http://localhost:3000

## Assumptions Made

- Used a single collection todos for simplicity.

- No authentication required to focus on CRUD functionality.

- Minimal validation: title required, description optional.

- Morgan logging (morgan('dev')) added for debugging during development.

- Some design choices made at 2 a.m. (“just make it work” style), e.g., simple folder names, basic error handling, straightforward route paths.
