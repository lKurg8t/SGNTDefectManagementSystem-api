import { TestCycle } from "../models/TestCycle.js";
import { createTestCycleSchema, updateTestCycleSchema } from "../validation/testcycle.schema.js";

export const listTestCycles = async (req, res) => {
  const cycles = await TestCycle.findAll();
  res.json(cycles);
};

export const getTestCycle = async (req, res) => {
  const cycle = await TestCycle.findByPk(req.params.id);
  if (!cycle) return res.status(404).json({ message: "Not found" });
  res.json(cycle);
};

export const createTestCycle = async (req, res) => {
  const parsed = createTestCycleSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
  const created = await TestCycle.create(parsed.data);
  res.status(201).json(created);
};

export const updateTestCycle = async (req, res) => {
  const parsed = updateTestCycleSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
  const cycle = await TestCycle.findByPk(req.params.id);
  if (!cycle) return res.status(404).json({ message: "Not found" });
  await cycle.update(parsed.data);
  res.json(cycle);
};

export const deleteTestCycle = async (req, res) => {
  const cycle = await TestCycle.findByPk(req.params.id);
  if (!cycle) return res.status(404).json({ message: "Not found" });
  await cycle.destroy();
  res.json({ message: "Test cycle deleted successfully" });
};
