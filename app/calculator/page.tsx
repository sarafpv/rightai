
import Navbar from "@/components/landing/Navbar";

export default function CalculatorPage() {
  return (
    <>
      <Navbar />

      <main className="mx-auto w-full max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">
          Optimize your AI workload
        </h1>

        <p className="mt-3 text-muted-foreground">
          Describe your current AI usage to discover
          potential cost savings.
        </p>
      </main>
    </>
  );
}
