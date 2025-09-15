import { z } from "zod";

export const createTestCycleSchema = z.object({
  project_id: z.string().min(1),
  cycle_name: z.string().min(1),
  duration: z.string().optional(),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  assigned_testers: z.array(z.number()).optional(),
  description: z.string().optional()
});

export const updateTestCycleSchema = createTestCycleSchema.partial();
