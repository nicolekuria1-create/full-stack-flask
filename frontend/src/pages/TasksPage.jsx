import { useEffect, useMemo, useState } from "react";

import { api } from "../api/client";

const emptyTask = {
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    due_date: "",
};

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [formData, setFormData] = useState(emptyTask);
    const [filters, setFilters] = useState({ status: "", priority: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    async function fetchTasks() {
        setLoading(true);
        setError("");

        const query = new URLSearchParams();
        if (filters.status) {
            query.set("status", filters.status);
        }
        if (filters.priority) {
            query.set("priority", filters.priority);
        }

        const endpoint = query.toString() ? `/api/tasks?${query}` : "/api/tasks";

        try {
            const data = await api.get(endpoint);
            setTasks(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTasks();
    }, [filters.status, filters.priority]);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    function handleFilterChange(event) {
        const { name, value } = event.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            const created = await api.post("/api/tasks", formData);
            setTasks((prev) => [created, ...prev]);
            setFormData(emptyTask);
        } catch (err) {
            setError(err.message);
        }
    }

    async function cycleStatus(task) {
        const sequence = ["todo", "in_progress", "done"];
        const currentIndex = sequence.indexOf(task.status);
        const next = sequence[(currentIndex + 1) % sequence.length];

        try {
            const updated = await api.patch(`/api/tasks/${task.id}`, { status: next });
            setTasks((prev) => prev.map((item) => (item.id === task.id ? updated : item)));
        } catch (err) {
            setError(err.message);
        }
    }

    async function removeTask(taskId) {
        try {
            await api.del(`/api/tasks/${taskId}`);
            setTasks((prev) => prev.filter((task) => task.id !== taskId));
        } catch (err) {
            setError(err.message);
        }
    }

    const hasTasks = useMemo(() => tasks.length > 0, [tasks]);

    return (
        <main className="page-wrap">
            <section className="split-panel">
                <article className="panel">
                    <h2>Create task</h2>
                    <form onSubmit={handleSubmit} className="form-grid compact">
                        <label>
                            Title
                            <input name="title" value={formData.title} onChange={handleChange} required />
                        </label>
                        <label>
                            Description
                            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" />
                        </label>
                        <label>
                            Status
                            <select name="status" value={formData.status} onChange={handleChange}>
                                <option value="todo">To do</option>
                                <option value="in_progress">In progress</option>
                                <option value="done">Done</option>
                            </select>
                        </label>
                        <label>
                            Priority
                            <select name="priority" value={formData.priority} onChange={handleChange}>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </label>
                        <label>
                            Due date
                            <input name="due_date" type="date" value={formData.due_date} onChange={handleChange} />
                        </label>
                        <button type="submit">Add task</button>
                    </form>
                </article>

                <article className="panel">
                    <h2>Tasks</h2>
                    <div className="filter-row">
                        <select name="status" value={filters.status} onChange={handleFilterChange}>
                            <option value="">All statuses</option>
                            <option value="todo">To do</option>
                            <option value="in_progress">In progress</option>
                            <option value="done">Done</option>
                        </select>
                        <select name="priority" value={filters.priority} onChange={handleFilterChange}>
                            <option value="">All priorities</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    {error ? <p className="error">{error}</p> : null}
                    {loading ? <p className="status">Loading tasks...</p> : null}

                    {!loading && !hasTasks ? <p className="status">No tasks match your filters.</p> : null}

                    <ul className="card-list">
                        {tasks.map((task) => (
                            <li key={task.id} className="list-card">
                                <div>
                                    <h3>{task.title}</h3>
                                    <p>{task.description || "No description"}</p>
                                    <small>
                                        {task.status} | {task.priority}
                                        {task.due_date ? ` | due ${task.due_date}` : ""}
                                    </small>
                                </div>
                                <div className="actions">
                                    <button type="button" className="ghost-button" onClick={() => cycleStatus(task)}>
                                        Next status
                                    </button>
                                    <button type="button" className="danger-button" onClick={() => removeTask(task.id)}>
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </article>
            </section>
        </main>
    );
}
