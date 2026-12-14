import Course from "../models/Course.js";
import asyncHandler from "../utils/asyncHandler.js";

function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// GET /api/courses?search=python&category=Data Science
export const listCourses = asyncHandler(async (req, res) => {
    const filter = {};

    if (req.query.category) {
        filter.category = String(req.query.category);
    }

    if (req.query.search) {
        const regex = new RegExp(escapeRegex(String(req.query.search).trim()), "i");
        filter.$or = [{ title: regex }, { category: regex }, { summary: regex }];
    }

    const courses = await Course.find(filter).sort("order").select("-curriculum -outcomes -description -schedule");
    res.json({ courses });
});

// GET /api/courses/categories
export const listCategories = asyncHandler(async (req, res) => {
    const courses = await Course.find().sort("order").select("category");
    res.json({ categories: [...new Set(courses.map((c) => c.category))] });
});

// GET /api/courses/:slug
export const getCourse = asyncHandler(async (req, res) => {
    const course = await Course.findOne({ slug: req.params.slug });

    if (!course) {
        return res.status(404).json({ message: "Course not found." });
    }

    res.json({ course });
});
