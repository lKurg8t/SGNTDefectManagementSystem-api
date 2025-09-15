import { Router } from "express";
import {
  listProjects,
  getProject,
  createProject,
  putProject,
  patchProject,
  deleteProject
} from "../controllers/project.controller.js";

const router = Router();

router.get("/", listProjects);               // GET /projects
router.get("/:id", getProject);              // GET /projects/:id
router.post("/", createProject);             // POST /projects
router.put("/:id", putProject);              // PUT /projects/:id
router.patch("/:id", patchProject);          // PATCH /projects/:id
router.delete("/:id", deleteProject);        // DELETE /projects/:id

export default router;
