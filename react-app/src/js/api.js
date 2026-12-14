// Small helper for calling the NEXORA backend (/api/...).
// The login cookie is sent automatically.
//
//   const data = await api("/courses");
//   const data = await api("/auth/login", { method: "POST", body: { email, password } });
//
// If the server answers with an error, it throws an Error that has
//   error.message -> text for the user
//   error.errors  -> { field: "message" } for form fields (when the server sends them)
export async function api(path, { method = "GET", body } = {}) {
    let response;

    try {
        response = await fetch("/api" + path, {
            method,
            credentials: "include",
            headers: body ? { "Content-Type": "application/json" } : undefined,
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch (err) {
        const error = new Error("Cannot reach the server. Please try again.");
        error.errors = {};
        throw error;
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(data.message || "Something went wrong.");
        error.status = response.status;
        error.errors = data.errors || {};
        throw error;
    }

    return data;
}
