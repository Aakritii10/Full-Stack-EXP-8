import React, { useState } from "react";
import axios from "axios";
import { Card, CardContent, TextField, Typography, Button, Alert } from "@mui/material";

const API_BASE_URL = "http://localhost:5000";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        username,
        password,
      });

      if (res.data?.token) {
        sessionStorage.setItem("token", res.data.token);
        window.location.assign("/dashboard");
        return;
      }

      setError("Login failed: token not received.");
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.response?.data?.error ||
        e?.message ||
        "Login failed.";
      setError(String(message));
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    login();
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 520 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" className="mb-3">
            Login
          </Typography>

          {error ? <Alert severity="error" className="mb-3">{error}</Alert> : null}

          <form onSubmit={onSubmit}>
            <TextField
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              autoComplete="username"
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              autoComplete="current-password"
            />

            <div className="d-grid mt-3">
              <Button
                type="submit"
                variant="contained"
                disabled={loading || !username || !password}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>

          <Typography variant="body2" color="text.secondary" className="mt-3">
            Backend: {API_BASE_URL}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
