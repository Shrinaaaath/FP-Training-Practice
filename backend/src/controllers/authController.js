import bcrypt from "bcryptjs";
import { z } from "zod";
import User from "../models/User.js";
import Activity from "../models/Activity.js";
import asyncHandler from "../utils/asyncHandler.js";
import { countries } from "../utils/countries.js";
import { COOKIE_NAME, cookieOptions, signToken } from "../middleware/auth.js";

// Same rules as the frontend form validation
const email = z
    .string({ required_error: "Email is required." })
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address.");

const password = z
    .string({ required_error: "Password is required." })
    .min(1, "Password is required.")
    .min(6, "Password must be at least 6 characters.");

const registerSchema = z.object({
    name: z.string({ required_error: "Full name is required." }).trim().min(1, "Full name is required."),
    email,
    country: z
        .string({ required_error: "Country is required." })
        .trim()
        .min(1, "Country is required.")
        .transform((value, ctx) => {
            const match = countries.find((c) => c.toLowerCase() === value.toLowerCase());
            if (!match) {
                ctx.addIssue({ code: "custom", message: "Enter a valid country name." });
                return z.NEVER;
            }
            return match;
        }),
    password,
});

const loginSchema = z.object({ email, password });

function sendUser(res, user, status = 200) {
    res.cookie(COOKIE_NAME, signToken(user._id), cookieOptions());
    res.status(status).json({ user });
}

export const register = asyncHandler(async (req, res) => {
    const data = registerSchema.parse(req.body);

    const exists = await User.findOne({ email: data.email.toLowerCase() });
    if (exists) {
        return res.status(409).json({
            message: "This email is already registered.",
            errors: { email: "This email is already registered." },
        });
    }

    const user = await User.create({
        name: data.name,
        email: data.email,
        country: data.country,
        passwordHash: await bcrypt.hash(data.password, 10),
    });

    await Activity.create({ user: user._id });

    sendUser(res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email.toLowerCase() });
    const ok = user && (await bcrypt.compare(data.password, user.passwordHash));

    if (!ok) {
        return res.status(401).json({
            message: "Invalid email or password.",
            errors: { password: "Invalid email or password." },
        });
    }

    sendUser(res, user);
});

export const logout = (req, res) => {
    res.clearCookie(COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });
    res.json({ message: "Logged out." });
};

export const me = (req, res) => {
    res.json({ user: req.user });
};
