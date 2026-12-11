import { Navigate } from "react-router-dom";
import { getUser } from "../services/auth";

function ProtectedRoute({ children, adminOnly = false }) {
  const user = getUser();
  const token = localStorage.getItem("token");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;