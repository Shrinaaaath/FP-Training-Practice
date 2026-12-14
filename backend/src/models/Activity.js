import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },

        weeklyGoalHours: { type: Number, default: 4 },
        weeklyHours: { type: Number, default: 0 },

        // Bar heights (0-100) for Mon..Sun
        days: {
            type: [{ day: String, height: Number, _id: false }],
            default: [
                { day: "Mon", height: 0 },
                { day: "Tue", height: 0 },
                { day: "Wed", height: 0 },
                { day: "Thu", height: 0 },
                { day: "Fri", height: 0 },
                { day: "Sat", height: 0 },
                { day: "Sun", height: 0 },
            ],
        },

        streak: { type: Number, default: 0 },
    },
    { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
