import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },

        status: { type: String, enum: ["progress", "completed"], default: "progress" },
        progress: { type: Number, min: 0, max: 100, default: 0 }, // percentage
        modulesCompleted: { type: Number, min: 0, default: 0 },
        totalModules: { type: Number, min: 0, default: 0 },
    },
    { timestamps: true }
);

// A user can enrol in a course only once
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

export default mongoose.model("Enrollment", enrollmentSchema);
