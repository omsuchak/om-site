import { getAllEssays } from "@/lib/essays";
import { WaterfrontExperience } from "@/components/WaterfrontExperience";

export default function HomePage() {
  const essays = getAllEssays();
  return <WaterfrontExperience essays={essays} />;
}
