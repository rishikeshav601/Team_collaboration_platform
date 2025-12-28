import protect from "../middleware/middleware.js";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from "../controllers/proControllers.js";
import router from "./userRoutes.js";

router.get("/projects", protect, getProjects);
router.post("/projects", protect, createProject);
router.put("/projects/:id", protect, updateProject);
router.delete("/projects/:id", protect, deleteProject);

export default router ;