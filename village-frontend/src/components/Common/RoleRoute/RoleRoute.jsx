import { Navigate } from "react-router-dom";
import { getRole, isAuthenticated } from "../../../utilis/storage";

function RoleRoute({ children, allowedRoles }) {
  const authenticated = isAuthenticated();
  const role = getRole();

  // Not logged in
  if (!authenticated) {
    return <Navigate to="/" replace />;
  }

  // Logged in but role is not allowed
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default RoleRoute;
