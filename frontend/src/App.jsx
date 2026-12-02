import { Navigate, Route, Routes } from "react-router-dom";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import NotesPage from "./pages/NotesPage";
import RegisterPage from "./pages/RegisterPage";
import TasksPage from "./pages/TasksPage";

function PublicOnly({ children }) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <p className="status">Checking session...</p>;
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default function App() {
    return (
        <div className="app-shell">
            <NavBar />
            <Routes>
                <Route
                    path="/login"
                    element={
                        <PublicOnly>
                            <LoginPage />
                        </PublicOnly>
                    }
                />
                <Route
                    path="/register"
                    element={
                        <PublicOnly>
                            <RegisterPage />
                        </PublicOnly>
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/tasks"
                    element={
                        <ProtectedRoute>
                            <TasksPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/notes"
                    element={
                        <ProtectedRoute>
                            <NotesPage />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </div>
    );
}
