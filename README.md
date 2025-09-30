# 3-Project Authentication Demo

A demo authentication system consisting of 3 projects.

## Project Structure

### 1. Backend Server (Express)

- **Location**: `backend/`
- **Port**: 3001
- **Features**: JWT token-based authentication API

### 2. React Web App

- **Location**: `react-web-app/`
- **Port**: 3000
- **Features**: Login page and dashboard

### 3. React Native App

- **Location**: `ReactNativeWebViewApp/`
- **Features**: Display React web app via WebView

## How to Run

### 1. Start Backend Server

```bash
cd backend
npm install
npm start
```

### 2. Start React Web App

```bash
cd react-web-app
npm install
npm start
```

### 3. Start React Native App

```bash
cd ReactNativeWebViewApp
npm install
npx react-native run-android  # or run-ios
```

## Demo Accounts

- **Username**: `admin`, **Password**: `password123`
- **Username**: `user`, **Password**: `user123`

## Test Scenario

1. Login on React web app
2. Access web app via WebView in React Native app
3. Verify that cookie-based authentication is shared between the two apps

## Tech Stack

- **Backend**: Express.js, JWT, Cookie Parser
- **Web App**: React, TypeScript, CSS3
- **Mobile App**: React Native, WebView
