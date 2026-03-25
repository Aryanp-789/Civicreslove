import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "../App.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Stats animation
  const [stats, setStats] = useState({ total: 0, resolved: 0, citizens: 0 });

  useEffect(() => {
    let t = 0, r = 0, c = 0;
    const interval = setInterval(() => {
      if (t < 1200) t += 40;
      if (r < 900) r += 30;
      if (c < 300) c += 10;

      setStats({
        total: Math.min(t, 1200),
        resolved: Math.min(r, 900),
        citizens: Math.min(c, 300)
      });

      if (t >= 1200 && r >= 900 && c >= 300) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Enter all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", { email, password });
      const token = res.data.token;

      // ✅ SAFE JWT DECODE (IMPORTANT FIX)
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const payload = JSON.parse(
        decodeURIComponent(
          atob(base64)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        )
      );

      // save to context + localStorage
      login(payload, token);

      // role-based redirect
      if (payload.role === "ADMIN") navigate("/admin");
      else if (payload.role === "OFFICER") navigate("/officer");
      else navigate("/citizen");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="container"
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: 60,
          alignItems: "center"
        }}
      >
        {/* LEFT INFO */}
        <div className="fade-up">
          <h1 style={{ color: "#22c55e" }}>Public Eye</h1>
          <p style={{ opacity: 0.75, maxWidth: 420 }}>
            A transparent platform to report, track, and resolve civic issues efficiently.
          </p>

          <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
            <div className="card stat-card">
              <h3>{stats.total}+</h3>
              <p>Total Issues</p>
            </div>
            <div className="card stat-card">
              <h3>{stats.resolved}+</h3>
              <p>Resolved</p>
            </div>
            <div className="card stat-card">
              <h3>{stats.citizens}+</h3>
              <p>Citizens</p>
            </div>
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="card fade-up" style={{ maxWidth: 420 }}>
          <h2>Welcome Back</h2>
          <p style={{ fontSize: 14, opacity: 0.7, marginBottom: 20 }}>
            Login to continue to your dashboard
          </p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              style={{ marginTop: 12 }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              style={{ width: "100%", marginTop: 18 }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p style={{ marginTop: 16, fontSize: 14, textAlign: "center" }}>
            New citizen? <Link to="/register">Create account</Link>
          </p>
        </div>
      </div>

     
    </>
  );
};

export default Login;
