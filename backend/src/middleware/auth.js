import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const COOKIE_NAME = "nexora_token";

// Cookie options for the login token (httpOnly = not readable from JavaScript)
export function cookieOptions() {
    return {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    };
}

export function signToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });
}

// Protect a route: the request must carry a valid login cookie
export async function requireAuth(req, res, next) {
    try {
        const token = req.cookies[COOKIE_NAME];

        if (!token) {
            return res.status(401).json({ message: "Please log in first." });
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(payload.id);

        if (!user) {
            return res.status(401).json({ message: "Account no longer exists." });
        }

        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Session expired. Please log in again." });
    }
}
