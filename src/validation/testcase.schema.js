import { z } from "zod";

export const createTestCaseSchema = z.object({
  name: z.string().min(1),
  details: z.string().min(1),
  expectedResults: z.string().min(1),
  priority: z.enum(["Low","Medium","High"]).default("Medium"),
  status: z.enum(["Draft","Active","Inactive"]).default("Draft")
});

export const updateTestCaseSchema = createTestCaseSchema.extend({
  id: z.string().min(1)
});
