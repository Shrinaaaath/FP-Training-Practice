import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createFeedback } from "../controllers/feedbackController.js";

const router = Router();

// Stop spam: a few feedback messages per visitor
const feedbackLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 10,
    message: { message: "Too many feedback messages. Please try again later." },
});

router.post("/", feedbackLimiter, createFeedback);

export default router;
