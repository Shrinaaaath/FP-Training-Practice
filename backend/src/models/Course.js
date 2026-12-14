import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
    {
        slug: { type: String, required: true, unique: true }, // web, data, design, ai, marketing, business
        order: { type: Number, default: 0 },

        title: { type: String, required: true },
        category: { type: String, required: true }, // "Web Development" (details page, categories list)
        tag: { type: String, required: true },      // "DEVELOPMENT" (catalog card label)
        subtitle: String,
        summary: String,                            // short text on the catalog card
        description: String,                        // long text on the details page

        instructor: String,
        duration: String,                           // "12 Weeks"
        level: String,                              // "Beginner"
        totalModules: { type: Number, default: 0 },

        image: String,                              // large image (details page)
        thumbnail: String,                          // card image (catalog / my learning)

        outcomes: [String],
        curriculum: [{ title: String, description: String, _id: false }],

        // Week-by-week plan shown on the course details page
        schedule: [
            {
                week: Number,
                title: String,
                description: String,
                sessions: [String],
                _id: false,
            },
        ],
    },
    { timestamps: true }
);

courseSchema.index({ title: "text", category: "text" });

export default mongoose.model("Course", courseSchema);
