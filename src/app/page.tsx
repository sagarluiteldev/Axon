import { resolveLummiMedia } from "@/lib/lummi";
import { HomeBExperience } from "@/components/home/HomeBExperience";

export default async function HomePage() {
  const media = await resolveLummiMedia();
  return <HomeBExperience media={media} />;
}
