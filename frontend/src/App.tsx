
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";
import api, { setAuthToken } from "./api/client";

const App: React.FC = () => {
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("password");
  const [isAuthed, setIsAuthed] = useState(!!localStorage.getItem("token"));
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");

  const submitAuth = async () => {
    setError("");
    try {
      if (mode === "register") {
        await api.post("/auth/register", { email, password });
      }
      const params = new URLSearchParams();
      params.append("username", email);
      params.append("password", password);
      const resp = await api.post("/auth/token", params, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });
      setAuthToken(resp.data.access_token);
      setIsAuthed(true);
    } catch (e: any) {
      setError("Authentication failed. Check credentials and backend.");
    }
  };

  if (!isAuthed) {
    return (
      <div className="auth-screen">
        <div className="auth-card">
          <h1>Welcome to Ultimate Crypto Analytics</h1>
          <p>Register once, then log in to access the full dashboard.</p>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p className="error-text">{error}</p>}
          <button onClick={submitAuth}>{mode === "login" ? "Log In" : "Register & Log In"}</button>
          <button
            className="link-button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Need an account? Register" : "Already have an account? Log in"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
};

export default App;
