import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { api } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        async function bootstrap() {
            try {
                const me = await api.get("/api/auth/me");
                if (mounted) {
                    setUser(me);
                }
            } catch {
                if (mounted) {
                    setUser(null);
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        }

        bootstrap();
        return () => {
            mounted = false;
        };
    }, []);

    async function register(payload) {
        const createdUser = await api.post("/api/auth/register", payload);
        setUser(createdUser);
        return createdUser;
    }

    async function login(payload) {
        const loggedInUser = await api.post("/api/auth/login", payload);
        setUser(loggedInUser);
        return loggedInUser;
    }

    async function logout() {
        await api.del("/api/auth/logout");
        setUser(null);
    }

    const value = useMemo(
        () => ({
            user,
            isLoading,
            register,
            login,
            logout,
        }),
        [user, isLoading]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}
