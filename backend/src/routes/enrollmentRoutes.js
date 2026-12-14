import { Router } from "express";
import {
    listEnrollments,
    enroll,
    updateProgress,
    removeEnrollment,
} from "../controllers/enrollmentController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", listEnrollments);
router.post("/", enroll);
router.patch("/:id", updateProgress);
router.delete("/:id", removeEnrollment);

export default router;
