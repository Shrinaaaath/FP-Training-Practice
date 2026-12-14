import "dotenv/config";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not set. Copy .env.example to .env first.");
    process.exit(1);
}

connectDB()
    .then(() => {
        app.listen(PORT, () => console.log(`NEXORA API running on http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error("Could not connect to MongoDB:", err.message);
        process.exit(1);
    });
