import DataSection from "@/components/DataSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Results from "@/components/Results";
import Robustness from "@/components/Robustness";
import SlideControls from "@/components/SlideControls";
import SlideFour from "@/components/SlideFour";
import SlideOne from "@/components/SlideOne";
import SlideThree, { ParallelTrends } from "@/components/SlideThree";

const slides = [
  { id: "top", title: "Research Question" },
  { id: "method", title: "Course Method" },
  { id: "strategy", title: "Identification Strategy" },
  { id: "data", title: "Data" },
  { id: "parallel-trends", title: "Parallel Trends" },
  { id: "event-study", title: "Event Study" },
  { id: "results", title: "Main Results" },
  { id: "robustness", title: "Robustness Checks" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="snap-y snap-proximity">
        <Hero />
        <SlideOne />
        <SlideThree />
        <DataSection />
        <ParallelTrends />
        <SlideFour />
        <Results />
        <Robustness />
      </main>
      <SlideControls slides={slides} />
      <Footer />
    </div>
  );
}
