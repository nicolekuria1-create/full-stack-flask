async function request(path, options = {}) {
    const response = await fetch(path, {
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const message = data?.error || "Request failed";
        throw new Error(message);
    }

    return data;
}

export const api = {
    get: (path) => request(path),
    post: (path, body) =>
        request(path, {
            method: "POST",
            body: JSON.stringify(body),
        }),
    patch: (path, body) =>
        request(path, {
            method: "PATCH",
            body: JSON.stringify(body),
        }),
    del: (path) =>
        request(path, {
            method: "DELETE",
        }),
};
