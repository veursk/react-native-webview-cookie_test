const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = 3001;
const JWT_SECRET = "your-secret-key"; // Use environment variables in production

// Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:8081"], // React web app and React Native app
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Simple user data (use database in production)
const users = [
  { id: 1, username: "admin", password: "password123" },
  { id: 2, username: "user", password: "user123" },
];

// Login API
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  // User authentication
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  // Send token via cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // Set to true in HTTPS
    sameSite: "lax",
    maxAge: 3600000, // 1 hour
  });

  res.json({
    message: "Login successful",
    user: { id: user.id, username: user.username },
  });
});

// Health check API (token verification)
app.get("/api/health", (req, res) => {
  const token = req.cookies.token;
  const headers = req.headers;

  console.log("headers", headers);
  console.log("token", token);

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({
      message: "Token is valid",
      user: { id: decoded.userId, username: decoded.username },
    });
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
});

// Logout API
app.post("/api/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logout successful" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
