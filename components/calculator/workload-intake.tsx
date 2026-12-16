"use client";

import { Sparkles, SlidersHorizontal } from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import WorkloadForm from "./workload-form";
import AIIntake from "./ai-intake";

export default function WorkloadIntake() {
  return (
    <section className="mx-auto w-full max-w-3xl">

      <Tabs defaultValue="ai" className="w-full">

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

        <TabsContent value="ai" className="mt-6">
          <AIIntake />
        </TabsContent>

        <TabsContent value="manual" className="mt-6">
          <WorkloadForm />
        </TabsContent>

      </Tabs>

    </section>
  );
}