"use client";

import { Layers, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { WorkloadDraft } from "@/types/workload";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { models } from "@/lib/data/models";

// Supported AI providers

const providers = [
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic" },
  { value: "google", label: "Google Gemini" },
  { value: "mistral", label: "Mistral AI" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "groq", label: "Groq" },
];

// Supported task types

const taskTypes = [
  {
    value: "chat",
    label: "Chat",
  },
  {
    value: "classification_extraction",
    label: "Classification / Extraction",
  },
  {
    value: "summarisation",
    label: "Summarisation",
  },
  {
    value: "code_generation",
    label: "Code Generation",
  },
  {
    value: "rag_qa",
    label: "RAG / Q&A",
  },
  {
    value: "agentic_multi_step",
    label: "Agentic / Multi-step",
  },
];

// Quality requirements

const qualityRequirements = [
  {
    value: "frontier",
    label: "Must stay frontier",
  },
  {
    value: "good_enough",
    label: "Good enough is fine",
  },
  {
    value: "cheapest_that_works",
    label: "Cheapest that works",
  },
];

// Properties received from the parent component

interface WorkloadFormProps {
  workload: WorkloadDraft;
  index: number;
  onChange: (
    changes: Partial<Omit<WorkloadDraft, "id">>
  ) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export default function WorkloadForm({
  workload,
  index,
  onChange,
  onRemove,
  canRemove,
}: WorkloadFormProps) {
  // Extract individual workload values

  const {
    provider,
    model,
    requestsPerMonth: requests,
    inputTokens,
    outputTokens,
    taskType,
    qualityRequirement: quality,
    repeatedPrefixPercentage: prefix,
    batchEligiblePercentage: batch,
  } = workload;

  // Filter models according to the selected provider

  const availableModels = models.filter(
    (item) => item.provider === provider
  );

  // Functions to update workload values

  const setModel = (value: string) =>
    onChange({ model: value });

  const setRequests = (value: string) =>
    onChange({ requestsPerMonth: value });

  const setInputTokens = (value: string) =>
    onChange({ inputTokens: value });

  const setOutputTokens = (value: string) =>
    onChange({ outputTokens: value });

  const setTaskType = (value: string) =>
    onChange({ taskType: value });

  const setQuality = (value: string) =>
    onChange({ qualityRequirement: value });

  const setPrefix = (value: number) =>
    onChange({ repeatedPrefixPercentage: value });

  const setBatch = (value: number) =>
    onChange({ batchEligiblePercentage: value });

  return (
    <Card className="rounded-2xl border-border bg-card shadow-sm">

      {/* Workload Header */}

      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-primary/10 p-3">
              <Layers className="h-5 w-5 text-primary" />
            </div>

            <div>
              <CardTitle className="text-lg">
                Workload {index + 1}
              </CardTitle>

              <CardDescription className="mt-1">
                Enter your current AI usage details.
              </CardDescription>
            </div>

          </div>

          {/* Remove Workload Button */}

          {canRemove && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onRemove}
              aria-label={`Remove workload ${index + 1}`}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}

        </div>
      </CardHeader>

      <CardContent className="space-y-7">

        {/* Provider and Model */}

        <div className="grid gap-5 md:grid-cols-2">

          {/* AI Provider */}

          <div className="space-y-2">

            <Label htmlFor={`provider-${workload.id}`}>
              AI Provider
            </Label>

            <Select
              value={provider}
              onValueChange={(value) =>
                onChange({
                  provider: value,
                  model: "",
                })
              }
            >
              <SelectTrigger
                id={`provider-${workload.id}`}
                className="w-full"
              >
                <SelectValue placeholder="Select provider" />
              </SelectTrigger>

              <SelectContent>
                {providers.map((item) => (
                  <SelectItem
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

          </div>

          {/* Current Model */}

          <div className="space-y-2">

            <Label htmlFor={`model-${workload.id}`}>
              Current Model
            </Label>

            <Select
              value={model}
              onValueChange={setModel}
              disabled={!provider || availableModels.length === 0}
            >
              <SelectTrigger
                id={`model-${workload.id}`}
                className="w-full"
              >
                <SelectValue placeholder="Select model" />
              </SelectTrigger>

              <SelectContent>
                {availableModels.map((item) => (
                  <SelectItem
                    key={item.id}
                    value={item.id}
                  >
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {provider && availableModels.length === 0 && (
              <p className="text-xs text-muted-foreground">
                Models for this provider have not been added yet.
              </p>
            )}

          </div>

        </div>

        <Separator />

        {/* Usage Information */}

        <div className="space-y-5">

          <h3 className="text-sm font-semibold">
            Usage information
          </h3>

          {/* Monthly Requests */}

          <div className="space-y-2">

            <Label htmlFor={`requests-${workload.id}`}>
              Requests per month
            </Label>

            <Input
              id={`requests-${workload.id}`}
              type="number"
              min={1}
              step={1}
              placeholder="e.g. 100000"
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
            />

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* Input Tokens */}

            <div className="space-y-2">

              <Label htmlFor={`inputTokens-${workload.id}`}>
                Average input tokens
              </Label>

              <Input
                id={`inputTokens-${workload.id}`}
                type="number"
                min={1}
                step={1}
                placeholder="e.g. 2000"
                value={inputTokens}
                onChange={(e) =>
                  setInputTokens(e.target.value)
                }
              />

              <p className="text-xs text-muted-foreground">
                Tokens sent per request.
              </p>

            </div>

            {/* Output Tokens */}

            <div className="space-y-2">

              <Label htmlFor={`outputTokens-${workload.id}`}>
                Average output tokens
              </Label>

              <Input
                id={`outputTokens-${workload.id}`}
                type="number"
                min={1}
                step={1}
                placeholder="e.g. 500"
                value={outputTokens}
                onChange={(e) =>
                  setOutputTokens(e.target.value)
                }
              />

              <p className="text-xs text-muted-foreground">
                Tokens generated per response.
              </p>

            </div>

          </div>

        </div>

        <Separator />

        {/* Task and Quality Requirements */}

        <div className="grid gap-5 md:grid-cols-2">

          {/* Task Type */}

          <div className="space-y-2">

            <Label htmlFor={`taskType-${workload.id}`}>
              Task type
            </Label>

            <Select
              value={taskType}
              onValueChange={setTaskType}
            >
              <SelectTrigger
                id={`taskType-${workload.id}`}
                className="w-full"
              >
                <SelectValue placeholder="Select task type" />
              </SelectTrigger>

              <SelectContent>
                {taskTypes.map((item) => (
                  <SelectItem
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

          </div>

          {/* Quality Requirement */}

          <div className="space-y-2">

            <Label htmlFor={`quality-${workload.id}`}>
              Quality requirement
            </Label>

            <Select
              value={quality}
              onValueChange={setQuality}
            >
              <SelectTrigger
                id={`quality-${workload.id}`}
                className="w-full"
              >
                <SelectValue placeholder="Select quality" />
              </SelectTrigger>

              <SelectContent>
                {qualityRequirements.map((item) => (
                  <SelectItem
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

          </div>

        </div>

        <Separator />

        {/* Optimization Settings */}

        <div className="space-y-7">

          <h3 className="text-sm font-semibold">
            Optimization settings
          </h3>

          {/* Repeated Input Prefix */}

          <div className="space-y-4">

            <div className="flex items-center justify-between">

              <Label>Repeated input prefix</Label>

              <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {prefix}%
              </span>

            </div>

            <Slider
              aria-label={`Workload ${index + 1} repeated input prefix`}
              value={[prefix]}
              min={0}
              max={100}
              step={1}
              onValueChange={([value]) => setPrefix(value)}
            />

            <p className="text-xs text-muted-foreground">
              Percentage of input tokens that remain identical
              across requests, such as system prompts.
            </p>

          </div>

          {/* Batch Eligible Requests */}

          <div className="space-y-4">

            <div className="flex items-center justify-between">

              <Label>Batch eligible requests</Label>

              <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {batch}%
              </span>

            </div>

            <Slider
              aria-label={`Workload ${index + 1} batch eligibility`}
              value={[batch]}
              min={0}
              max={100}
              step={1}
              onValueChange={([value]) => setBatch(value)}
            />

            <p className="text-xs text-muted-foreground">
              Percentage of requests that can wait up to
              24 hours for processing.
            </p>

          </div>

        </div>

      </CardContent>
    </Card>
  );
}