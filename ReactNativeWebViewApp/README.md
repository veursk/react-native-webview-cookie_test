# React Native WebView App

An app created with React Native CLI that displays a React web app using WebView.

## Features

- Display web app using React Native WebView
- Can communicate with Express backend server
- Cookie-based authentication support

## Installation and Running

### Android

```bash
cd ReactNativeWebViewApp
npm install
npx react-native run-android
```

### iOS

```bash
cd ReactNativeWebViewApp
npm install
npx react-native run-ios
```

## Start Development Server

```bash
npm start
```

## Important Notes

- React web app must be running on `http://localhost:3000`
- Express backend server must be running on `http://localhost:3001`
- Test on Android emulator or real device
- HTTP communication is enabled with `android:usesCleartextTraffic="true"` setting

## Project Structure

```
ReactNativeWebViewApp/
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/                     # React Native source code
├── App.tsx                  # Main app component (includes WebView)
└── package.json             # Dependencies and scripts
```
