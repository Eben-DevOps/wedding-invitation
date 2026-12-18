import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { EventDetails } from "@/components/EventDetails";
import { Gallery } from "@/components/Gallery";
import { ColorOfDay } from "@/components/ColorOfDay";
import { GiftRegistry } from "@/components/GiftRegistry";
import { Enquiries } from "@/components/Enquiries";
import { Footer } from "@/components/Footer";
import { MusicPlayer } from "@/components/MusicPlayer";
import { DreamyBackground } from "@/components/DreamyBackground";

// Short links like /gifts or /gallery scroll straight to that section.
// Old /rsvp and /travel links (from earlier invites) land on the details/contact sections.
const sectionMap: Record<string, string> = {
  details: "details",
  gallery: "gallery",
  gifts: "gifts",
  contact: "contact",
  "dress-code": "dress-code",
  rsvp: "details",
  travel: "contact",
};

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const targetId = sectionMap[location.pathname.substring(1)];
    if (!targetId) return;
    const t = setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
    return () => clearTimeout(t);
  }, [location]);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden transition-colors duration-700">
      <DreamyBackground />
      <Navigation />
      <MusicPlayer />
      <main className="relative z-10">
        <Hero />
        <EventDetails />
        <Gallery />
        <ColorOfDay />
        <GiftRegistry />
        <Enquiries />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
