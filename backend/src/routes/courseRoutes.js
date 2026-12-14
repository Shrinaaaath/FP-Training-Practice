import { Router } from "express";
import { listCourses, listCategories, getCourse } from "../controllers/courseController.js";

const router = Router();

router.get("/", listCourses);
router.get("/categories", listCategories);
router.get("/:slug", getCourse);

export default router;
