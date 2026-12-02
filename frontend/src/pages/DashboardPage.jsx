import { useEffect, useState } from "react";

import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ tasks: 0, notes: 0, doneTasks: 0 });
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        async function loadSummary() {
            try {
                const [tasks, notes] = await Promise.all([api.get("/api/tasks"), api.get("/api/notes")]);
                if (!mounted) {
                    return;
                }
                setStats({
                    tasks: tasks.length,
                    notes: notes.length,
                    doneTasks: tasks.filter((task) => task.status === "done").length,
                });
            } catch (err) {
                if (mounted) {
                    setError(err.message);
                }
            }
        }

        loadSummary();

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <main className="page-wrap">
            <section className="hero-panel">
                <p className="overline">Welcome back</p>
                <h2>{user.username}</h2>
                <p>Keep momentum with focused execution and concise reflection notes.</p>
            </section>

            {error ? <p className="error">{error}</p> : null}

            <section className="stats-grid">
                <article className="stat-card">
                    <h3>Total tasks</h3>
                    <strong>{stats.tasks}</strong>
                </article>
                <article className="stat-card">
                    <h3>Completed tasks</h3>
                    <strong>{stats.doneTasks}</strong>
                </article>
                <article className="stat-card">
                    <h3>Saved notes</h3>
                    <strong>{stats.notes}</strong>
                </article>
            </section>
        </main>
    );
}
