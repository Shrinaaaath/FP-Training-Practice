import { ZodError } from "zod";

export function notFound(req, res) {
    res.status(404).json({ message: "Route not found." });
}

export function errorHandler(err, req, res, next) {
    // Validation errors -> { errors: { field: "message" } }
    if (err instanceof ZodError) {
        const errors = {};
        err.issues.forEach((issue) => {
            const field = issue.path[0] || "form";
            if (!errors[field]) {
                errors[field] = issue.message;
            }
        });
        return res.status(400).json({ message: "Please fix the highlighted fields.", errors });
    }

    // Invalid ObjectId etc.
    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid id." });
    }

    console.error(err);
    res.status(err.status || 500).json({ message: err.message || "Server error." });
}
