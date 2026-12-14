import { z } from "zod";
import User from "../models/User.js";
import Activity from "../models/Activity.js";
import asyncHandler from "../utils/asyncHandler.js";

const profileSchema = z.object({
    name: z.string().trim().min(1, "Full name is required.").optional(),
    email: z.string().trim().email("Enter a valid email address.").optional(),
    phone: z.string().trim().max(30).optional(),
    location: z.string().trim().max(100).optional(),
    about: z.string().trim().max(1000).optional(),
    interests: z.array(z.string().trim().min(1)).max(20).optional(),
    goal: z.string().trim().max(200).optional(),
});

// GET /api/profile
export const getProfile = (req, res) => {
    res.json({ user: req.user });
};

// PUT /api/profile
export const updateProfile = asyncHandler(async (req, res) => {
    const data = profileSchema.parse(req.body);

    if (data.email && data.email.toLowerCase() !== req.user.email) {
        const taken = await User.findOne({ email: data.email.toLowerCase() });
        if (taken) {
            return res.status(409).json({
                message: "This email is already registered.",
                errors: { email: "This email is already registered." },
            });
        }
    }

    Object.assign(req.user, data);
    await req.user.save();

    res.json({ user: req.user });
});

// GET /api/activity
export const getActivity = asyncHandler(async (req, res) => {
    const activity =
        (await Activity.findOne({ user: req.user._id })) ||
        (await Activity.create({ user: req.user._id }));

    res.json({ activity });
});
