# FSD3 MT2

Starter repository with a React + Vite frontend and an Express backend.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```sh
npm install
npm --prefix frontend install
npm --prefix backend install
npm run dev
```

The frontend runs at http://localhost:5173 and the API at http://localhost:3001.
The API health endpoint is `GET /api/health`.

## Production build

```sh
npm run build
npm start
```
