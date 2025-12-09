import Hero from "@/components/Hero";
import AIHeritageGuide from "../components/AIHeritageGuide";
import HeritageFacts from "../components/HeritageFacts";
import HomeSlider from "../components/HomeSlider";
import FeedbackSection from "@/components/FeedbackSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <HeritageFacts />
      <AIHeritageGuide />
      <HomeSlider />
      <FeedbackSection/>
    </div>
  );
}
