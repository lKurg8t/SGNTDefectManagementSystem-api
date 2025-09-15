import { Router } from "express";
import { listTestCycles, getTestCycle, createTestCycle, updateTestCycle, deleteTestCycle } from "../controllers/testcycle.controller.js";

const router = Router();

router.get("/", listTestCycles);
router.get("/:id", getTestCycle);
router.post("/", createTestCycle);
router.put("/:id", updateTestCycle);
router.delete("/:id", deleteTestCycle);

export default router;
