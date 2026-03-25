import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  if (!email) {
    return (
      <div className="container" style={{ marginTop: 100 }}>
        <div className="card">
          <h3>Email not found</h3>
          <p>Please register again.</p>
          <button onClick={() => navigate("/register")}>
            Go to Register
          </button>
        </div>
      </div>
    );
  }

  const handleVerify = async () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }

    try {
      setLoading(true);
      await API.post("/auth/verify-otp", { email, otp });
      alert("Email verified successfully");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await API.post("/auth/resend-otp", { email });
      alert("OTP resent to email");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to resend OTP");
    }
  };

  return (
    <div className="container" style={{ marginTop: 100 }}>
      <div className="card" style={{ maxWidth: 400 }}>
        <h2>Verify OTP</h2>

        <p style={{ fontSize: 14, opacity: 0.8 }}>
          OTP sent to <b>{email}</b>
        </p>

        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          onClick={handleVerify}
          disabled={loading}
          style={{ width: "100%", marginTop: 12 }}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <button
          className="secondary"
          onClick={handleResend}
          style={{ width: "100%", marginTop: 10 }}
        >
          Resend OTP
        </button>
      </div>
    </div>
  );
};

export default VerifyOtp;
