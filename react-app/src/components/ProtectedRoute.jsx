import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Pages that need a login (My Learning, Profile).
// Logged-out visitors are sent to the login page and come back after logging in.
function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    // Still asking the backend who is logged in
    if (loading) {
        return null;
    }

    if (!user) {
        return <Navigate to="/login.html" state={{ from: location.pathname }} replace />;
    }

    return children;
}

export default ProtectedRoute;
