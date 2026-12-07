import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Requires login
export const ProtectedRoute = () => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

// Requires admin role (superadmin bhi allowed)
export const AdminRoute = () => {
  const { isLoggedIn, isAdmin } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login"   replace />;
  if (!isAdmin)    return <Navigate to="/"        replace />;
  return <Outlet />;
};

// Requires superadmin role (home page control)
export const SuperAdminRoute = () => {
  const { isLoggedIn, isAdmin, isSuperAdmin } = useAuth();
  if (!isLoggedIn)    return <Navigate to="/login" replace />;
  if (!isSuperAdmin)  return <Navigate to={isAdmin ? "/admin" : "/"} replace />;
  return <Outlet />;
};