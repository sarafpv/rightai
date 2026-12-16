"use client";

import { useState } from "react";
import { Layers } from "lucide-react";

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

const providers = [
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic" },
  { value: "google", label: "Google Gemini" },
  { value: "mistral", label: "Mistral AI" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "groq", label: "Groq" },
];

const taskTypes = [
  { value: "chat", label: "Chat" },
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

export default function WorkloadForm() {
  const [provider, setProvider] = useState("");
  const [model, setModel] = useState("");

  const [requests, setRequests] = useState("");
  const [inputTokens, setInputTokens] = useState("");
  const [outputTokens, setOutputTokens] = useState("");

  const [taskType, setTaskType] = useState("");
  const [quality, setQuality] = useState("");

  const [prefix, setPrefix] = useState(0);
  const [batch, setBatch] = useState(0);

  const availableModels = models.filter(
    (item) => item.provider === provider
  );

  return (
    <Card className="rounded-2xl border-border bg-card shadow-sm">

      <CardHeader className="pb-2">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-primary/10 p-3">
            <Layers className="h-5 w-5 text-primary" />
          </div>

          <div>
            <CardTitle className="text-lg">
              Workload 1
            </CardTitle>

            <CardDescription className="mt-1">
              Enter your current AI usage details.
            </CardDescription>
          </div>

        </div>

      </CardHeader>

      <CardContent className="space-y-7">

        {/* Provider and Model */}

        <div className="grid gap-5 md:grid-cols-2">

          <div className="space-y-2">
            <Label htmlFor="provider">
              AI Provider
            </Label>

            <Select
              value={provider}
              onValueChange={(value) => {
                setProvider(value);
                setModel("");
              }}
            >
              <SelectTrigger
                id="provider"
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

          <div className="space-y-2">
            <Label htmlFor="model">
              Current Model
            </Label>

            <Select
              value={model}
              onValueChange={setModel}
              disabled={!provider || availableModels.length === 0}
            >
              <SelectTrigger
                id="model"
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

          <div className="space-y-2">
            <Label htmlFor="requests">
              Requests per month
            </Label>

            <Input
              id="requests"
              type="number"
              min={1}
              step={1}
              placeholder="e.g. 100000"
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <div className="space-y-2">
              <Label htmlFor="inputTokens">
                Average input tokens
              </Label>

              <Input
                id="inputTokens"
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

            <div className="space-y-2">
              <Label htmlFor="outputTokens">
                Average output tokens
              </Label>

              <Input
                id="outputTokens"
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

        {/* Task and Quality */}

        <div className="grid gap-5 md:grid-cols-2">

          <div className="space-y-2">
            <Label htmlFor="taskType">
              Task type
            </Label>

            <Select
              value={taskType}
              onValueChange={setTaskType}
            >
              <SelectTrigger
                id="taskType"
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

          <div className="space-y-2">
            <Label htmlFor="quality">
              Quality requirement
            </Label>

            <Select
              value={quality}
              onValueChange={setQuality}
            >
              <SelectTrigger
                id="quality"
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

          <div className="space-y-4">

            <div className="flex items-center justify-between">
              <Label>Repeated input prefix</Label>

              <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {prefix}%
              </span>
            </div>

            <Slider
              aria-label="Repeated input prefix percentage"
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

          <div className="space-y-4">

            <div className="flex items-center justify-between">
              <Label>Batch eligible requests</Label>

              <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {batch}%
              </span>
            </div>

            <Slider
              aria-label="Batch eligible requests percentage"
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