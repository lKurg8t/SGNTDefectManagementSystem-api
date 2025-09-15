import { Router } from "express";
import { listTestCases, getTestCase, createTestCase, updateTestCase, deleteTestCase } from "../controllers/testcase.controller.js";

const router = Router();

router.get("/", listTestCases);
router.get("/:id", getTestCase);
router.post("/", createTestCase);
router.put("/:id", updateTestCase);
router.delete("/:id", deleteTestCase);

export default router;
