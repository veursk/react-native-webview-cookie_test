import React, { useState, useEffect } from "react";
import "./Dashboard.css";

interface User {
  id: number;
  username: string;
}

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [healthStatus, setHealthStatus] = useState<string>("Checking...");
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const checkHealth = async () => {
    try {
      const response = await fetch("/api/health", {
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        setHealthStatus("✅ Token is valid");
      } else {
        setHealthStatus("❌ Token is invalid");
      }
    } catch (error) {
      setHealthStatus("❌ Health check failed");
    } finally {
      setLastChecked(new Date());
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome, {user.username}!</h1>
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <div className="status-card">
          <h3>Authentication Status</h3>
          <p className="status">{healthStatus}</p>
          <p className="last-checked">
            Last checked:{" "}
            {lastChecked ? lastChecked.toLocaleTimeString() : "Never"}
          </p>
          <button onClick={checkHealth} className="check-button">
            Check Again
          </button>
        </div>

        <div className="info-card">
          <h3>Project Information</h3>
          <p>
            This is a React web application that communicates with an Express
            backend server.
          </p>
          <p>
            The authentication is handled using JWT tokens stored in HTTP-only
            cookies.
          </p>
          <p>This app can also be viewed in a React Native WebView.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
