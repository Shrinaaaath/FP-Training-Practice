import { z } from "zod";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import asyncHandler from "../utils/asyncHandler.js";

// Progress % and status follow from modules completed
function applyProgress(enrollment) {
    const total = enrollment.totalModules || 0;
    const done = Math.min(enrollment.modulesCompleted, total);

    enrollment.modulesCompleted = done;
    enrollment.progress = total > 0 ? Math.round((done / total) * 100) : 0;
    enrollment.status = total > 0 && done >= total ? "completed" : "progress";
}

// GET /api/enrollments?status=progress&search=web&sort=high|low|name
export const listEnrollments = asyncHandler(async (req, res) => {
    let enrollments = await Enrollment.find({ user: req.user._id })
        .sort("createdAt")
        .populate("course", "slug title tag thumbnail summary instructor duration level");

    const all = enrollments;

    const { status, search, sort } = req.query;

    if (status === "progress" || status === "completed") {
        enrollments = enrollments.filter((e) => e.status === status);
    }

    if (search) {
        const text = String(search).toLowerCase().trim();
        enrollments = enrollments.filter((e) => e.course.title.toLowerCase().includes(text));
    }

    if (sort === "high") {
        enrollments = [...enrollments].sort((a, b) => b.progress - a.progress);
    } else if (sort === "low") {
        enrollments = [...enrollments].sort((a, b) => a.progress - b.progress);
    } else if (sort === "name") {
        enrollments = [...enrollments].sort((a, b) => a.course.title.localeCompare(b.course.title));
    }

    // Overview numbers for the My Learning page
    const active = all.filter((e) => e.status === "progress");
    const stats = {
        inProgress: active.length,
        completed: all.filter((e) => e.status === "completed").length,
        averageProgress: active.length
            ? Math.round(active.reduce((sum, e) => sum + e.progress, 0) / active.length)
            : 0,
    };

    res.json({ enrollments, stats });
});

// POST /api/enrollments  { courseSlug: "web" }
export const enroll = asyncHandler(async (req, res) => {
    const { courseSlug } = z.object({ courseSlug: z.string().min(1, "Course is required.") }).parse(req.body);

    const course = await Course.findOne({ slug: courseSlug });
    if (!course) {
        return res.status(404).json({ message: "Course not found." });
    }

    const existing = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (existing) {
        return res.status(409).json({ message: "You are already enrolled in this course." });
    }

    const enrollment = await Enrollment.create({
        user: req.user._id,
        course: course._id,
        totalModules: course.totalModules,
    });

    res.status(201).json({ enrollment });
});

// PATCH /api/enrollments/:id  { modulesCompleted: 5 }
export const updateProgress = asyncHandler(async (req, res) => {
    const { modulesCompleted } = z
        .object({ modulesCompleted: z.number({ invalid_type_error: "Must be a number." }).int().min(0) })
        .parse(req.body);

    const enrollment = await Enrollment.findOne({ _id: req.params.id, user: req.user._id });
    if (!enrollment) {
        return res.status(404).json({ message: "Enrollment not found." });
    }

    enrollment.modulesCompleted = modulesCompleted;
    applyProgress(enrollment);
    await enrollment.save();

    res.json({ enrollment });
});

// DELETE /api/enrollments/:id
export const removeEnrollment = asyncHandler(async (req, res) => {
    const result = await Enrollment.deleteOne({ _id: req.params.id, user: req.user._id });

    if (result.deletedCount === 0) {
        return res.status(404).json({ message: "Enrollment not found." });
    }

    res.json({ message: "Enrollment removed." });
});
