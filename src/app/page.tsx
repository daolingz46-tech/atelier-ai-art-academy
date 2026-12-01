import { CosmosStudioHero } from "@/components/CosmosStudioHero";
import { StudioPlaza } from "@/components/StudioPlaza";
import { HeroManifesto } from "@/components/HeroManifesto";
import { HomeSections } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <div>
      <CosmosStudioHero />
      <StudioPlaza />
      <HeroManifesto />
      <HomeSections />
    </div>
  );
}
