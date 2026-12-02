import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { register } = useAuth();

    const [formData, setFormData] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await register(formData);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="auth-shell">
            <section className="auth-card">
                <h2>Create account</h2>
                <p>Start tracking tasks and reflections securely.</p>

                {error ? <p className="error">{error}</p> : null}

                <form onSubmit={handleSubmit} className="form-grid">
                    <label>
                        Username
                        <input name="username" type="text" value={formData.username} onChange={handleChange} required />
                    </label>
                    <label>
                        Email
                        <input name="email" type="email" value={formData.email} onChange={handleChange} required />
                    </label>
                    <label>
                        Password
                        <input
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={8}
                            required
                        />
                    </label>
                    <button disabled={submitting} type="submit">
                        {submitting ? "Creating account..." : "Register"}
                    </button>
                </form>

                <p>
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </section>
        </main>
    );
}
