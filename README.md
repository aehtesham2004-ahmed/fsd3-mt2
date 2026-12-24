# FSD3 MT2

Starter repository with a React + Vite frontend and a Node.js + Express backend using MongoDB through Mongoose.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB running locally or a MongoDB connection URI

## Run locally

```sh
npm install
npm --prefix frontend install
npm --prefix backend install
Copy-Item backend/.env.example backend/.env
npm run dev
```

Set `MONGODB_URI` in `backend/.env` before starting the API. The frontend runs at http://localhost:5173 and the API at http://localhost:3001.
The API health endpoint is `GET /api/health`.

## Production build

```sh
npm run build
npm start
```
