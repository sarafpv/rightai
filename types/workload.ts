
import type { z } from "zod";

import type {
  workloadSchema,
  taskTypeSchema,
  qualityRequirementSchema,
} from "@/lib/schemas/workload";

export type TaskType = z.infer<typeof taskTypeSchema>;

export type QualityRequirement = z.infer<
  typeof qualityRequirementSchema
>;

export type Workload = z.infer<typeof workloadSchema>;




export interface WorkloadDraft {
  id: string;
  provider: string;
  model: string;
  requestsPerMonth: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixPercentage: number;
  batchEligiblePercentage: number;
}
