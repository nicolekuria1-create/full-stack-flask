import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({ email: "", password: "" });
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
            await login(formData);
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
                <h2>Sign in</h2>
                <p>Continue your workflow from where you left off.</p>

                {error ? <p className="error">{error}</p> : null}

                <form onSubmit={handleSubmit} className="form-grid">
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
                            required
                        />
                    </label>
                    <button disabled={submitting} type="submit">
                        {submitting ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p>
                    New here? <Link to="/register">Create your account</Link>
                </p>
            </section>
        </main>
    );
}
