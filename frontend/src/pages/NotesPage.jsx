import { useEffect, useState } from "react";

import { api } from "../api/client";

const emptyNote = { title: "", content: "" };

export default function NotesPage() {
    const [notes, setNotes] = useState([]);
    const [formData, setFormData] = useState(emptyNote);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    async function fetchNotes() {
        setLoading(true);
        setError("");

        try {
            const data = await api.get("/api/notes");
            setNotes(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchNotes();
    }, []);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            const created = await api.post("/api/notes", formData);
            setNotes((prev) => [created, ...prev]);
            setFormData(emptyNote);
        } catch (err) {
            setError(err.message);
        }
    }

    async function removeNote(noteId) {
        try {
            await api.del(`/api/notes/${noteId}`);
            setNotes((prev) => prev.filter((note) => note.id !== noteId));
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <main className="page-wrap">
            <section className="split-panel">
                <article className="panel">
                    <h2>Capture reflection</h2>
                    <form onSubmit={handleSubmit} className="form-grid compact">
                        <label>
                            Title
                            <input name="title" value={formData.title} onChange={handleChange} required />
                        </label>
                        <label>
                            Content
                            <textarea name="content" rows="6" value={formData.content} onChange={handleChange} required />
                        </label>
                        <button type="submit">Save note</button>
                    </form>
                </article>

                <article className="panel">
                    <h2>Your notes</h2>
                    {error ? <p className="error">{error}</p> : null}
                    {loading ? <p className="status">Loading notes...</p> : null}

                    {!loading && notes.length === 0 ? <p className="status">No notes yet. Add your first reflection.</p> : null}

                    <ul className="card-list">
                        {notes.map((note) => (
                            <li key={note.id} className="list-card">
                                <div>
                                    <h3>{note.title}</h3>
                                    <p>{note.content}</p>
                                    <small>Updated {new Date(note.updated_at).toLocaleString()}</small>
                                </div>
                                <div className="actions">
                                    <button type="button" className="danger-button" onClick={() => removeNote(note.id)}>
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
