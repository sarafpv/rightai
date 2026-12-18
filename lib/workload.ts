import type { WorkloadDraft } from "@/types/workload";

export function createEmptyWorkload(): WorkloadDraft {
  return {
    id: crypto.randomUUID(),
    provider: "",
    model: "",
    requestsPerMonth: "",
    inputTokens: "",
    outputTokens: "",
    taskType: "",
    qualityRequirement: "",
    repeatedPrefixPercentage: 0,
    batchEligiblePercentage: 0,
  };
}