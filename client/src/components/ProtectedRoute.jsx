import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useContext(AuthContext);

  console.log("PROTECTED ROUTE CHECK");
  console.log("loading:", loading);
  console.log("user:", user);
  console.log("required role:", role);

  if (loading) {
    return <div style={{ padding: 20 }}>Loading auth...</div>;
  }

  if (!user) {
    console.log("REDIRECT: no user");
    return <Navigate to="/" replace />;
  }

  if (role && user.role?.toUpperCase() !== role) {
    console.log("REDIRECT: role mismatch", user.role);
    return <Navigate to="/" replace />;
  }

  console.log("ACCESS GRANTED");
  return children;
};

export default ProtectedRoute;
