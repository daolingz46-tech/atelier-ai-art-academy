import { CosmosStudioHero } from "@/components/CosmosStudioHero";
import { ToolMarqueeStrip } from "@/components/ToolMarqueeStrip";
import { StudioPlaza } from "@/components/StudioPlaza";
import { HeroManifesto } from "@/components/HeroManifesto";
import { HomeSections } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <div>
      <CosmosStudioHero />
      <ToolMarqueeStrip />
      <StudioPlaza />
      <HeroManifesto />
      <HomeSections />
    </div>
  );
}
