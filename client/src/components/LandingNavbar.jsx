import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const LandingNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
        padding: "14px 80px",
        background: scrolled
          ? "rgba(2,6,23,0.9)"
          : "transparent",
        borderBottom: scrolled
          ? "1px solid rgba(148,163,184,0.15)"
          : "none",
        backdropFilter: "blur(10px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.3s ease"
      }}
    >
      <h3 style={{ color: "#22c55e", margin: 0 }}>Public Eye</h3>

      <div style={{ display: "flex", gap: 20 }}>
        <button className="secondary" onClick={() => navigate("/login")}>
          Login
        </button>
        <button onClick={() => navigate("/register")}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingNavbar;
