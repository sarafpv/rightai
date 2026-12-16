# RightAi — Build Log

## Day 1 — 2026-12-15

**Hours worked:** [Enter actual hours]

**Shipped today:**
- Reviewed the assignment requirements and identified the six
  compulsory MVP features.
- Finalised the product name, RightAi.
- Selected Next.js, TypeScript, Tailwind CSS and shadcn/ui
  as the primary development stack.
- Initialised the Next.js project and configured shadcn/ui
  with Radix UI and the Nova preset.
- Established the initial project structure.
- Designed a dark theme with subtle accent colours to make
  the interface comfortable for extended use.
- Developed the initial landing page, navigation,
  hero section and report preview.
- Created the initial calculator page and configured routing.
- Connected the local project to GitHub and pushed the
  initial implementation.

**Learned:**
- Understood how Next.js App Router uses separate page.tsx
  files to represent different routes.
- Learned how reusable UI components can maintain consistency
  across a Next.js application.
- Understood the importance of separating presentation,
  business logic and pricing data.
- Identified the importance of transparent calculations
  when building a cost optimisation product.

**Stuck on:**
- The initial Next.js installation was taking longer than
  expected, so I explored manual project configuration.
- Encountered npm naming restrictions because the project
  directory contained uppercase letters. Fixed this by
  renaming the directory to lowercase.
- Git was initially tracking files outside the project
  directory. Corrected the repository configuration and
  verified the project root.
- The first GitHub push failed because the remote URL
  contained a placeholder username. Updated the remote URL
  and successfully pushed the project.

**Tomorrow:**
- Research AI provider pricing and model capabilities.
- Define TypeScript interfaces for models and workloads.
- Implement input validation.
- Begin developing the workload intake feature.


## Day 2 — 2026-12-16

**Hours worked:** [Enter actual hours]

**Shipped today:**
- Defined TypeScript interfaces for AI providers, model
  tiers, token pricing, caching and pricing bands.
- Created a structured workload schema using Zod.
- Derived TypeScript workload types from the validation
  schema to avoid maintaining duplicate definitions.
- Began building a centralised AI model pricing catalogue.
- Implemented reusable pricing functions for OpenAI models.
- Included support for standard pricing, batch pricing,
  cache pricing and long-context pricing bands.
- Developed the calculator page layout with separate tabs
  for manual and AI-assisted workload entry.
- Started implementing the manual workload form with
  provider selection, model selection, token inputs,
  task types, quality requirements and percentage sliders.
- Established a component structure for the workload
  intake feature.

**Learned:**
- Learned the difference between TypeScript's compile-time
  type checking and Zod's runtime validation.
- Understood how z.infer can reduce duplication between
  validation schemas and TypeScript types.
- Learned how provider-specific pricing rules affect
  the accuracy of cost calculations.
- Understood why pricing data should be maintained separately
  from the calculation engine.
- Explored how React state and array filtering can be used
  to create dependent dropdowns.
- Identified the importance of allowing users to review
  AI-generated estimates before calculating costs.

**Stuck on:**
- Encountered TypeScript syntax errors in the initial model
  catalogue because a model object was not correctly
  assigned to an exported data structure.
- Initially found it difficult to distinguish between model
  interfaces, workload types and actual pricing data.
- Different providers use different caching rules,
  retention periods and pricing thresholds, making a
  single universal pricing structure difficult to design.
- Balancing backend development with frontend progress
  required reconsidering the implementation sequence.

**Tomorrow:**
- Complete the remaining AI provider catalogue.
- Complete multiple workload support.
- Connect the manual form to Zod validation.
- Implement form persistence using localStorage.
- Implement the plain-English intake feature using an LLM.
- Begin documenting pricing sources and AI prompts.