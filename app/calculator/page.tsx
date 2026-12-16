import Navbar from "@/components/landing/Navbar";
import WorkloadIntake from "@/components/calculator/workload-intake";

export default function CalculatorPage() {
  return (
    <>
      <Navbar />

      <main className="mx-auto w-full max-w-5xl px-6 py-16">

        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Optimize your AI workload
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Describe your AI usage or enter your workload
            manually to discover potential cost savings.
          </p>
        </div>

        <WorkloadIntake />

      </main>
    </>
  );
}