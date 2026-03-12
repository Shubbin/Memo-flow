import { Navigate, Outlet } from "react-router-dom";

const useAuth = () => {
  const token = localStorage.getItem("token");
  const userStr = localStorage.getItem("user");
  
  if (!token || !userStr) return { isAuthenticated: false };
  
  try {
    const user = JSON.parse(userStr);
    // In a real app, you might want to validate the token with the server here
    // or check its expiration locally
    return { isAuthenticated: true, user };
  } catch (err) {
    return { isAuthenticated: false };
  }
};

export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
