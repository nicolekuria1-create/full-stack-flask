import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <p className="status">Checking session...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
