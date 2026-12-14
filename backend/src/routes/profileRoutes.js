import { Router } from "express";
import { getProfile, updateProfile, getActivity } from "../controllers/profileController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.get("/activity", getActivity);

export default router;
