import { z } from "zod";

export const StatusEnum = z.enum(["active", "development", "completed"]);

export const createProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().default(""),
  status: StatusEnum,
  progress: z.number().int().min(0).max(100),
  teamSize: z.number().int().min(0),
  bugs: z.number().int().min(0),
  testCases: z.number().int().min(0),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) // DATEONLY
});

export const updateProjectSchema = createProjectSchema.extend({
  id: z.string().min(1)
});
