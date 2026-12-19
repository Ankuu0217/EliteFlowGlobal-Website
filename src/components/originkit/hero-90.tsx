import "./post.css";
import "./fonts-local.css";
/* eslint-disable */
import VantaHero from "@/components/originkit/ui/hero-90/vanta-hero-content";

export default function VantaHeroSection() {
  return (
    // The section takes its height from its parent.
    <div className="h-dvh w-full">
      <VantaHero />
    </div>
  );
}
