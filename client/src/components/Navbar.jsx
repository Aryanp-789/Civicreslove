import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const getRoleColor = () => {
    if (user?.role === "ADMIN") return "#f59e0b";
    if (user?.role === "OFFICER") return "#38bdf8";
    return "#22c55e";
  };

  return (
    <div
      style={{
        padding: "16px 32px",
        background: "rgba(2,6,23,0.9)",
        borderBottom: "1px solid #1e293b",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}
    >
      {/* LEFT */}
      <h3
        style={{
          color: "#22c55e",
          cursor: "pointer",
          letterSpacing: 0.5
        }}
        onClick={() => navigate("/")}
      >
        Public Eye
      </h3>

      {/* RIGHT */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span
          style={{
            fontSize: 14,
            padding: "4px 10px",
            borderRadius: 20,
            background: "rgba(255,255,255,0.08)",
            color: getRoleColor(),
            textTransform: "uppercase",
            letterSpacing: 0.6
          }}
        >
          {user?.role}
        </span>

        <button
          className="secondary"
          style={{ padding: "6px 14px" }}
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
