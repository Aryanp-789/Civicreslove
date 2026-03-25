import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../App.css";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password)
      return alert("All fields required");

    try {
      setLoading(true);
      await API.post("/auth/register", form);
      alert("OTP sent to your email");
      navigate("/verify-otp", { state: { email: form.email } });
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="card fade-up" style={{ maxWidth: 420 }}>
        <h2>Create Account</h2>
        <p style={{ fontSize: 14, opacity: 0.7, marginBottom: 20 }}>
          Register to report and track civic issues
        </p>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            style={{ marginTop: 12 }}
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Create password"
            style={{ marginTop: 12 }}
            value={form.password}
            onChange={handleChange}
          />

          <button style={{ width: "100%", marginTop: 18 }} disabled={loading}>
            {loading ? "Sending OTP..." : "Register"}
          </button>
        </form>

        <p style={{ marginTop: 16, fontSize: 14, textAlign: "center" }}>
          Already registered? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
