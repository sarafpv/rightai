"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { z } from "zod";

import {
  Sparkles,
  SlidersHorizontal,
  Plus,
  RotateCcw,
  Calculator,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import { Button } from "@/components/ui/button";

import WorkloadForm from "./workload-form";
import AIIntake from "./ai-intake";

import { createEmptyWorkload } from "@/lib/workload";

import {
  validateWorkloads,
  type WorkloadError,
} from "@/lib/validate-workloads";

import type {
  WorkloadDraft,
  Workload,
} from "@/types/workload";

// Local storage key

const STORAGE_KEY = "rightai-workloads-v1";

// Schema for incomplete workload drafts

const draftSchema = z.object({
  id: z.string().uuid(),
  provider: z.string(),
  model: z.string(),
  requestsPerMonth: z.string(),
  inputTokens: z.string(),
  outputTokens: z.string(),
  taskType: z.string(),
  qualityRequirement: z.string(),
  repeatedPrefixPercentage: z.number().min(0).max(100),
  batchEligiblePercentage: z.number().min(0).max(100),
});

// Schema for saved browser data

const savedStateSchema = z.object({
  workloads: z
    .array(draftSchema)
    .min(1)
    .max(50)
    .refine(
      (items) =>
        new Set(items.map((item) => item.id)).size ===
        items.length
    ),

  activeTab: z.enum(["ai", "manual"]),
});

export default function WorkloadIntake() {
  // Workload state

  const [workloads, setWorkloads] = useState<
    WorkloadDraft[]
  >([]);

  // Selected input method

  const [activeTab, setActiveTab] = useState<
    "ai" | "manual"
  >("ai");

  // Browser storage state

  const [isLoaded, setIsLoaded] = useState(false);

  const [storageError, setStorageError] = useState(false);

  // Validation state

  const [errors, setErrors] = useState<
    WorkloadError[]
  >([]);

  const [validatedWorkloads, setValidatedWorkloads] =
    useState<Workload[]>([]);

  // Restore previously saved workloads

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {
          const parsedData = JSON.parse(savedData);

          const result =
            savedStateSchema.safeParse(parsedData);

          if (result.success) {
            setWorkloads(result.data.workloads);
            setActiveTab(result.data.activeTab);
          } else {
            setWorkloads([createEmptyWorkload()]);
            setStorageError(true);
          }
        } else {
          setWorkloads([createEmptyWorkload()]);
        }
      } catch {
        setWorkloads([createEmptyWorkload()]);
        setStorageError(true);
      } finally {
        setIsLoaded(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  // Automatically save workload changes

  useEffect(() => {
    if (!isLoaded || workloads.length === 0) return;

    try {
      const dataToSave = {
        workloads,
        activeTab,
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(dataToSave)
      );
    } catch {
      queueMicrotask(() => {
        setStorageError(true);
      });
    }
  }, [workloads, activeTab, isLoaded]);

  // Clear previous validation results

  function clearValidation() {
    setErrors([]);
    setValidatedWorkloads([]);
  }

  // Add another workload

  function addWorkload() {
    if (workloads.length >= 50) return;

    const newWorkload = createEmptyWorkload();

    setWorkloads((previous) => [
      ...previous,
      newWorkload,
    ]);

    clearValidation();
  }

  // Remove an existing workload

  function removeWorkload(id: string) {
    setWorkloads((previous) =>
      previous.length > 1
        ? previous.filter((item) => item.id !== id)
        : previous
    );

    clearValidation();
  }

  // Update an individual workload

  function updateWorkload(
    id: string,
    changes: Partial<Omit<WorkloadDraft, "id">>
  ) {
    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, ...changes }
          : item
      )
    );

    clearValidation();
  }

  // Reset all workloads

  function resetWorkloads() {
    const confirmed = window.confirm(
      "Are you sure you want to clear all workloads?"
    );

    if (!confirmed) return;

    try {
      localStorage.removeItem(STORAGE_KEY);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }

    setWorkloads([createEmptyWorkload()]);
    setActiveTab("manual");

    clearValidation();
  }

  // Handle form submission

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const result = validateWorkloads(workloads);

    // Handle invalid workloads

    if (!result.success) {
      setErrors(result.errors);
      setValidatedWorkloads([]);

      requestAnimationFrame(() => {
        document
          .getElementById("validation-errors")
          ?.focus();
      });

      return;
    }

    // Store successfully validated workloads

    setErrors([]);
    setValidatedWorkloads(result.data);

    // Cost calculation engine will be connected here
  }

  // Loading state

  if (!isLoaded) {
    return (
      <section className="mx-auto w-full max-w-3xl">
        <div className="animate-pulse space-y-4">
          <div className="h-12 rounded-xl bg-muted" />
          <div className="h-64 rounded-2xl bg-muted" />
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl">

      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          if (value === "ai" || value === "manual") {
            setActiveTab(value);
          }
        }}
        className="w-full"
      >

        {/* Input Method Selection */}

        <TabsList className="grid h-12 w-full grid-cols-2 rounded-xl bg-muted p-1">

          <TabsTrigger
            value="ai"
            className="flex h-full items-center gap-2 rounded-lg"
          >
            <Sparkles className="h-4 w-4" />
            Describe with AI
          </TabsTrigger>

          <TabsTrigger
            value="manual"
            className="flex h-full items-center gap-2 rounded-lg"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Enter manually
          </TabsTrigger>

        </TabsList>

        {/* Browser Storage Warning */}

        {storageError && (
          <p
            role="alert"
            className="mt-4 text-sm text-amber-400"
          >
            Saved data could not be restored or browser
            storage is unavailable.
          </p>
        )}

        {/* AI-Assisted Input */}

        <TabsContent value="ai" className="mt-6">
          <AIIntake />
        </TabsContent>

        {/* Manual Workload Input */}

        <TabsContent value="manual" className="mt-6">

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6"
          >

            {/* Workload Count and Reset */}

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-sm font-medium">
                  Your workloads ({workloads.length})
                </h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  {storageError
                    ? "Automatic saving may be unavailable."
                    : "Automatically saved in this browser."}
                </p>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetWorkloads}
                className="gap-2 text-muted-foreground hover:text-destructive"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>

            </div>

            {/* Render All Workloads */}

            {workloads.map((workload, index) => (
              <WorkloadForm
                key={workload.id}
                workload={workload}
                index={index}
                onChange={(changes) =>
                  updateWorkload(workload.id, changes)
                }
                onRemove={() =>
                  removeWorkload(workload.id)
                }
                canRemove={workloads.length > 1}
              />
            ))}

            {/* Add Workload Button */}

            <Button
              type="button"
              variant="outline"
              className="h-12 w-full border-dashed"
              onClick={addWorkload}
              disabled={workloads.length >= 50}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add another workload
            </Button>

            {workloads.length >= 50 && (
              <p className="text-center text-xs text-muted-foreground">
                Maximum of 50 workloads reached.
              </p>
            )}

            {/* Validation Errors */}

            {errors.length > 0 && (
              <div
                id="validation-errors"
                role="alert"
                tabIndex={-1}
                className="rounded-xl border border-red-400/20 bg-red-400/5 p-5"
              >

                <div className="mb-3 flex items-center gap-2">

                  <CircleAlert className="h-5 w-5 text-red-400" />

                  <h3 className="text-sm font-medium text-red-400">
                    Please correct the following errors
                  </h3>

                </div>

                <ul className="space-y-2">

                  {errors.map((error, index) => (
                    <li
                      key={`${error.workloadId}-${error.field}-${index}`}
                      className="text-sm text-red-300"
                    >
                      {error.workloadNumber > 0 && (
                        <span className="font-medium">
                          Workload {error.workloadNumber}:{" "}
                        </span>
                      )}

                      {error.message}
                    </li>
                  ))}

                </ul>

              </div>
            )}

            {/* Successful Validation */}

            {validatedWorkloads.length > 0 && (
              <div
                role="status"
                className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5"
              >

                <div className="flex items-center gap-2">

                  <CircleCheck className="h-5 w-5 text-emerald-400" />

                  <p className="text-sm font-medium text-emerald-300">
                    All workloads validated successfully.
                  </p>

                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {validatedWorkloads.length} workload(s)
                  ready for cost calculation.
                </p>

              </div>
            )}

            {/* Submit Button */}

            <Button
              type="submit"
              size="lg"
              className="h-13 w-full gap-2 rounded-xl text-base font-medium"
            >
              <Calculator className="h-5 w-5" />
              Calculate savings
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Free to use. No account required.
            </p>

          </form>

        </TabsContent>

      </Tabs>

    </section>
  );
}