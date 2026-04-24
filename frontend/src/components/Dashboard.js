import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, Typography, Button, Alert } from "@mui/material";

const API_BASE_URL = "http://localhost:5000";

function Dashboard() {
  const [data, setData] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const token = sessionStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      window.location.assign("/");
    }
  }, [token]);

  const getData = async () => {
    if (!token) {
      window.location.assign("/");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/protected`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      // Backend may return string or JSON
      setData(typeof res.data === "string" ? res.data : JSON.stringify(res.data));
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.response?.data?.error ||
        e?.message ||
        "Request failed.";
      setError(String(message));
      setData("");

      if (e?.response?.status === 401 || e?.response?.status === 403) {
        // Token invalid/expired -> clear and redirect to login
        sessionStorage.removeItem("token");
        window.location.assign("/");
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    window.location.assign("/");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 720 }}>
      <Card>
        <CardContent>
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
            <Typography variant="h5">Dashboard</Typography>
            <div className="d-flex gap-2">
              <Button variant="contained" color="success" onClick={getData} disabled={loading}>
                {loading ? "Fetching..." : "Fetch Data"}
              </Button>
              <Button variant="contained" color="error" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>

          <Typography variant="body2" color="text.secondary" className="mt-2">
            Protected API: GET {API_BASE_URL}/protected
          </Typography>

          {error ? <Alert severity="error" className="mt-3">{error}</Alert> : null}

          <div className="mt-3">
            <Typography variant="subtitle1" className="mb-1">
              Response
            </Typography>
            <pre className="bg-light p-3 rounded" style={{ whiteSpace: "pre-wrap" }}>
              {data || "(no data yet)"}
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Dashboard;
