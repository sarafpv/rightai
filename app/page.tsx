
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import ReportPreview from "@/components/landing/ReportPreview";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <ReportPreview />
      </main>
    </>
  );
}
