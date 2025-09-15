import { TestCase } from "../models/TestCase.js";
import { createTestCaseSchema, updateTestCaseSchema } from "../validation/testcase.schema.js";

export const listTestCases = async (req, res) => {
  const cases = await TestCase.findAll();
  res.json(cases);
};

export const getTestCase = async (req, res) => {
  const tc = await TestCase.findByPk(req.params.id);
  if (!tc) return res.status(404).json({ message: "Not found" });
  res.json(tc);
};

export const createTestCase = async (req, res) => {
  const parsed = createTestCaseSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
  const created = await TestCase.create(parsed.data);
  res.status(201).json(created);
};

export const updateTestCase = async (req, res) => {
  const parsed = updateTestCaseSchema.safeParse({ ...req.body, id: req.params.id });
  if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
  const tc = await TestCase.findByPk(req.params.id);
  if (!tc) return res.status(404).json({ message: "Not found" });
  await tc.update(parsed.data);
  res.json(tc);
};

export const deleteTestCase = async (req, res) => {
  const tc = await TestCase.findByPk(req.params.id);
  if (!tc) return res.status(404).json({ message: "Not found" });
  await tc.destroy();
  res.json({ message: "Test case deleted successfully" });
};
