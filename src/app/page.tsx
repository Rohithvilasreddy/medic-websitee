import HeroSection from "@/components/sections/HeroSection";
import ChallengesSection from "@/components/sections/ChallengesSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import MQTTBridgeSection from "@/components/sections/MQTTBridgeSection";
import PipelineSection from "@/components/sections/PipelineSection";
import DashboardPreviewSection from "@/components/sections/DashboardPreviewSection";
import ProtocolComparison from "@/components/sections/ProtocolComparison";
import IndustriesSection from "@/components/sections/IndustriesSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ChallengesSection />
      <FeaturesSection />
      <ArchitectureSection />
      <MQTTBridgeSection />
      <PipelineSection />
      <DashboardPreviewSection />
      <ProtocolComparison />
      <IndustriesSection />
    </>
  );
}
