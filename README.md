# CampusCare — Campus Facility Complaint Management

A full stack complaint tracker for campus facilities. Students can submit reports; the facilities team can search, filter, review, update, and delete them.

## Stack and requirements

- Node.js 20 or newer
- npm
- MongoDB running locally or a MongoDB connection URI
- React and Vite
- Node.js, Express, MongoDB, and Mongoose

## Run locally

```sh
npm install
npm --prefix frontend install
npm --prefix backend install
Copy-Item backend/.env.example backend/.env
npm run dev
```

Set `MONGODB_URI` in `backend/.env` before starting the API. The database is named `CampusComplaintDB`; MongoDB creates its `complaints` collection when the first report is saved. The frontend runs at http://localhost:5173 and the API at http://localhost:3001.

## Features

- Dashboard with total, pending, in-progress, and resolved counts.
- Complaint form with required student, contact, category, location, and description fields.
- Complaint list with roll number search, category and status filters, details, status updates, and deletion.
- Mongoose validation, timestamps, and Pending as the default status.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/complaints` | Submit a complaint |
| GET | `/api/complaints` | List complaints (`rollNumber`, `category`, and `status` query filters) |
| GET | `/api/complaints/:id` | Get complaint details |
| PUT | `/api/complaints/:id` | Update complaint fields or status |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/dashboard` | Get complaint counts |

## Deploy on Render

The root `render.yaml` describes a single web service that serves the built React app and Express API together. In Render, create a Blueprint from this GitHub repository and provide `MONGODB_URI` when prompted. Use a MongoDB Atlas URI with access allowed from Render; keep the URI in Render's environment settings and out of Git. Render builds the frontend and starts the API from the repository root.

Live deployment: [CampusCare on Render](https://campuscare-r6d6.onrender.com)

## Student footer

Replace `[Your Name]` and `[Your Roll Number]` in `frontend/src/App.jsx` with your details before submission. Do not put database credentials in the repository; keep them in `backend/.env` (ignored by Git).
The API health endpoint is `GET /api/health`.

## Production build

```sh
npm run build
npm start
```
