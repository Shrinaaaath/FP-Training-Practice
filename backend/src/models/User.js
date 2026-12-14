import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        country: { type: String, required: true, trim: true },
        passwordHash: { type: String, required: true },

        // Profile page fields
        phone: { type: String, default: "", trim: true },
        location: { type: String, default: "", trim: true },
        about: { type: String, default: "", trim: true },
        interests: { type: [String], default: [] },
        goal: { type: String, default: "", trim: true },
    },
    { timestamps: true }
);

// Never send the password hash to the client
userSchema.set("toJSON", {
    transform(doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
    },
});

export default mongoose.model("User", userSchema);
