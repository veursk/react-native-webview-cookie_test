# Express Backend Server

A backend server using Express that provides JWT token-based authentication.

## Features

- **Login API**: User authentication and JWT token transmission via cookies
- **Health Check API**: Token verification from cookies to check authentication status
- **Logout API**: Remove token from cookies

## Installation and Running

```bash
cd backend
npm install
npm start
```

Run in development mode:

```bash
npm run dev
```

The server runs on `http://localhost:3001`.

## API Endpoints

### POST /api/login

Login request

```json
{
  "username": "admin",
  "password": "password123"
}
```

### GET /api/health

Token verification (reads token from cookies)

### POST /api/logout

Logout (removes token from cookies)

## Demo Accounts

- Username: `admin`, Password: `password123`
- Username: `user`, Password: `user123`
