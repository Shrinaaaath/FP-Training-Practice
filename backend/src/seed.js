import "dotenv/config";
import fs from "fs";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Course from "./models/Course.js";
import User from "./models/User.js";
import Enrollment from "./models/Enrollment.js";
import Activity from "./models/Activity.js";

// Loads the 6 courses, plus a demo user whose data matches the sample
// "My Learning" page of the original site.
//   npm run seed
async function seed() {
    await connectDB();

    const courses = JSON.parse(fs.readFileSync(new URL("./data/courses.json", import.meta.url)));

    // Courses: upsert by slug, so re-running never duplicates
    for (const course of courses) {
        await Course.updateOne({ slug: course.slug }, course, { upsert: true });
    }
    console.log(`Courses ready: ${courses.length}`);

    // Demo user
    let user = await User.findOne({ email: "demo@nexora.com" });
    if (!user) {
        user = await User.create({
            name: "Sameer",
            email: "demo@nexora.com",
            country: "India",
            passwordHash: await bcrypt.hash("demo123", 10),
            phone: "+1 555 0123",
            location: "Tamil Nadu, India",
            about:
                "Passionate about technology, programming and building modern digital experiences. " +
                "Always interested in learning new skills and exploring innovative ideas.",
            interests: ["Web Development", "Programming", "Technology"],
            goal: "Become a full-stack developer",
        });
        console.log("Demo user created: demo@nexora.com / demo123");
    }

    // Demo enrollments: [modules completed, progress % shown on the original page]
    const demo = { web: [8, 68], data: [4, 42], design: [7, 81], ai: [10, 100] };
    for (const [slug, [done, progress]] of Object.entries(demo)) {
        const course = await Course.findOne({ slug });

        await Enrollment.updateOne(
            { user: user._id, course: course._id },
            {
                user: user._id,
                course: course._id,
                totalModules: course.totalModules,
                modulesCompleted: done,
                progress,
                status: progress >= 100 ? "completed" : "progress",
            },
            { upsert: true }
        );
    }

    // Demo weekly activity
    await Activity.updateOne(
        { user: user._id },
        {
            user: user._id,
            weeklyGoalHours: 4,
            weeklyHours: 3,
            streak: 5,
            days: [
                { day: "Mon", height: 40 },
                { day: "Tue", height: 75 },
                { day: "Wed", height: 55 },
                { day: "Thu", height: 90 },
                { day: "Fri", height: 65 },
                { day: "Sat", height: 30 },
                { day: "Sun", height: 10 },
            ],
        },
        { upsert: true }
    );

    console.log("Seed complete.");
    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
