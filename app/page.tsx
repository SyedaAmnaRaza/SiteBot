import Nav          from "@/components/Nav";
import Hero         from "@/components/Hero";
import ValueStrip   from "@/components/ValueStrip";
import Problem      from "@/components/Problem";
import HowItWorks   from "@/components/HowItWorks";
import AgentFleet   from "@/components/AgentFleet";
import SocialProof  from "@/components/SocialProof";
import AgentDeepDive from "@/components/AgentDeepDive";
import Pricing      from "@/components/Pricing";
import FAQ          from "@/components/FAQ";
import FinalCTA     from "@/components/FinalCTA";
import Footer       from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <ValueStrip />
      <Problem />
      <HowItWorks />
      <AgentFleet />
      <SocialProof />
      <AgentDeepDive />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
