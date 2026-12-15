import jwt from "jsonwebtoken";
import { z } from "zod";
import Feedback from "../models/Feedback.js";
import asyncHandler from "../utils/asyncHandler.js";
import { COOKIE_NAME } from "../middleware/auth.js";

// Rating is required (1-5). Comment and email are optional.
const feedbackSchema = z.object({
    rating: z
        .number({ required_error: "Please choose a rating.", invalid_type_error: "Please choose a rating." })
        .int("Please choose a rating.")
        .min(1, "Please choose a rating.")
        .max(5, "Please choose a rating."),
    comment: z.string().trim().max(1000, "Comment can be at most 1000 characters.").optional().default(""),
    email: z
        .string()
        .trim()
        .optional()
        .default("")
        .refine((value) => value === "" || z.string().email().safeParse(value).success, "Enter a valid email address."),
    page: z.string().trim().max(100).optional().default(""),
});

// Feedback works for visitors too: if a valid login cookie is present we remember who sent it
function getUserId(req) {
    try {
        const token = req.cookies[COOKIE_NAME];
        if (!token) return null;
        return jwt.verify(token, process.env.JWT_SECRET).id;
    } catch (err) {
        return null;
    }
}

export const createFeedback = asyncHandler(async (req, res) => {
    const data = feedbackSchema.parse(req.body);

    await Feedback.create({ ...data, user: getUserId(req) });

    res.status(201).json({ message: "Thank you for your feedback!" });
});
