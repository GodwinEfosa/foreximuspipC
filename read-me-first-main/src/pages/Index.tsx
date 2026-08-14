import { Nav } from "@/components/fantac/Nav";
import { Hero } from "@/components/fantac/Hero";
import { StatsBar } from "@/components/fantac/StatsBar";
import { WhatIsFantaC } from "@/components/fantac/WhatIsFantaC";
import { NewMusicEra } from "@/components/fantac/NewMusicEra";
import { ForArtists } from "@/components/fantac/ForArtists";
import { FinalCTA } from "@/components/fantac/FinalCTA";
import { Footer } from "@/components/fantac/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <StatsBar />
      <WhatIsFantaC />
      <NewMusicEra />
      <ForArtists />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
