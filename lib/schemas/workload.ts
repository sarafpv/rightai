
import { z } from "zod";

export const providerSchema = z.enum([
  "openai",
  "anthropic",
  "google",
  "mistral",
  "deepseek",
  "groq",
]);

export const taskTypeSchema = z.enum([
  "chat",
  "classification_extraction",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic_multi_step",
]);

export const qualityRequirementSchema = z.enum([
  "frontier",
  "good_enough",
  "cheapest_that_works",
]);

export const workloadSchema = z.object({
  id: z.string().min(1),

  provider: providerSchema,

  model: z.string().trim().min(1, "Please select a model"),

  requestsPerMonth: z
    .number()
    .int()
    .min(1, "Enter at least one monthly request")
    .max(1_000_000_000),

  inputTokens: z
    .number()
    .int()
    .min(1, "Enter at least one input token")
    .max(10_000_000),

  outputTokens: z
    .number()
    .int()
    .min(0, "Output tokens cannot be negative")
    .max(10_000_000),

  taskType: taskTypeSchema,

  qualityRequirement: qualityRequirementSchema,

  repeatedPrefixPercentage: z
    .number()
    .min(0)
    .max(100),

  batchEligiblePercentage: z
    .number()
    .min(0)
    .max(100),
});

export const workloadsSchema = z
  .array(workloadSchema)
  .min(1, "Add at least one workload")
  .max(50, "Maximum 50 workloads allowed")
  .refine(
    (workloads) =>
      new Set(workloads.map((workload) => workload.id)).size ===
      workloads.length,
    { message: "Workload IDs must be unique" }
  );
