import { workloadSchema } from "@/lib/schemas/workload";
import { models } from "@/lib/data/models";

import type {
  Workload,
  WorkloadDraft,
} from "@/types/workload";

// Structure of a validation error

export interface WorkloadError {
  workloadId: string;
  workloadNumber: number;
  field: string;
  message: string;
}

// Structure of the validation result

export type ValidationResult =
  | {
      success: true;
      data: Workload[];
    }
  | {
      success: false;
      errors: WorkloadError[];
    };

// User-friendly error messages

const errorMessages: Record<string, string> = {
  provider: "Please select an AI provider.",

  model: "Please select a valid AI model.",

  requestsPerMonth:
    "Enter a valid number of monthly requests.",

  inputTokens:
    "Enter a valid number of input tokens.",

  outputTokens:
    "Enter a valid number of output tokens.",

  taskType: "Please select a task type.",

  qualityRequirement:
    "Please select a quality requirement.",

  repeatedPrefixPercentage:
    "Repeated prefix must be between 0 and 100%.",

  batchEligiblePercentage:
    "Batch eligibility must be between 0 and 100%.",
};

// Convert a numeric input into a valid positive integer

function parsePositiveInteger(value: string): number {
  if (value.trim() === "") {
    return NaN;
  }

  const number = Number(value);

  if (!Number.isSafeInteger(number) || number <= 0) {
    return NaN;
  }

  return number;
}

// Validate all workloads

export function validateWorkloads(
  drafts: WorkloadDraft[]
): ValidationResult {
  const errors: WorkloadError[] = [];

  const validatedWorkloads: Workload[] = [];

  // Ensure at least one workload exists

  if (drafts.length === 0 || drafts.length > 50) {
    return {
      success: false,
      errors: [
        {
          workloadId: "",
          workloadNumber: 0,
          field: "workloads",
          message: "Enter between 1 and 50 workloads.",
        },
      ],
    };
  }

  // Prevent duplicate workload IDs

  const uniqueIds = new Set(
    drafts.map((draft) => draft.id)
  );

  if (uniqueIds.size !== drafts.length) {
    return {
      success: false,
      errors: [
        {
          workloadId: "",
          workloadNumber: 0,
          field: "workloads",
          message: "Duplicate workload IDs detected.",
        },
      ],
    };
  }

  // Validate each individual workload

  drafts.forEach((draft, index) => {
    const workloadNumber = index + 1;

    const formattedWorkload = {
      ...draft,

      requestsPerMonth: parsePositiveInteger(
        draft.requestsPerMonth
      ),

      inputTokens: parsePositiveInteger(
        draft.inputTokens
      ),

      outputTokens: parsePositiveInteger(
        draft.outputTokens
      ),
    };

    // Validate using our existing Zod schema

    const result = workloadSchema.safeParse(
      formattedWorkload
    );

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = String(issue.path[0] ?? "workload");

        errors.push({
          workloadId: draft.id,
          workloadNumber,
          field,
          message: errorMessages[field] ?? issue.message,
        });
      });

      return;
    }

    // Check whether model belongs to selected provider

    const selectedModel = models.find(
      (item) =>
        item.id === result.data.model &&
        item.provider === result.data.provider
    );

    if (!selectedModel) {
      errors.push({
        workloadId: draft.id,
        workloadNumber,
        field: "model",
        message:
          "Select a model belonging to the chosen provider.",
      });

      return;
    }

    // Check the combined context window

    const totalTokens =
      result.data.inputTokens +
      result.data.outputTokens;

    if (totalTokens > selectedModel.contextWindow) {
      errors.push({
        workloadId: draft.id,
        workloadNumber,
        field: "inputTokens",
        message:
          `Total tokens exceed the context window of ` +
          `${selectedModel.contextWindow.toLocaleString()} tokens.`,
      });

      return;
    }

    // Store successfully validated workload

    validatedWorkloads.push(result.data);
  });

  // Return errors if any workload is invalid

  if (errors.length > 0) {
    return {
      success: false,
      errors,
    };
  }

  // Return successfully validated workloads

  return {
    success: true,
    data: validatedWorkloads,
  };
}