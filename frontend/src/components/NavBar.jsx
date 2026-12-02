import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function NavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate("/login");
    }

    return (
        <header className="topbar">
            <div>
                <h1>FlowDesk</h1>
                <p>Personal planning and reflection workspace</p>
            </div>

            {user ? (
                <nav className="nav-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/tasks">Tasks</Link>
                    <Link to="/notes">Notes</Link>
                    <button onClick={handleLogout} className="ghost-button" type="button">
                        Logout
                    </button>
                </nav>
            ) : (
                <nav className="nav-links">
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </nav>
            )}
        </header>
    );
}
