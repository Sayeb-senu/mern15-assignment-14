# MERN 15 | M-14 Assignment

A simple Express.js application demonstrating routing, controllers, middleware, and cookies.

## Requirements
- Node.js (LTS)
- npm

## Installation
```bash
npm install
```

## Run
```bash
npm start
```

The server runs at http://localhost:3000 by default.

## Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns the welcome JSON response |
| GET | `/user` | Returns user information through a controller |
| GET | `/login` | Sets the `user=john` HTTP-only cookie |

## Middleware
The logger middleware prints `Request Received` for every incoming request.

## Cookie
The `/login` route sets a cookie named `user` with value `john`. It uses `httpOnly` and `sameSite: 'lax'` options.
