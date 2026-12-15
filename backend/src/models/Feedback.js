import mongoose from "mongoose";

// Feedback sent from the chatbot (logged-in users and visitors)
const feedbackSchema = new mongoose.Schema(
    {
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, trim: true, maxlength: 1000, default: "" },
        email: { type: String, trim: true, lowercase: true, default: "" },
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        page: { type: String, trim: true, maxlength: 100, default: "" },
    },
    { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);
