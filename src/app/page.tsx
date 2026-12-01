import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import StatusGuide from "@/components/StatusGuide";
import ProductStage from "@/components/ProductStage";
import BentoFeatures from "@/components/BentoFeatures";
import RoleFeatures from "@/components/RoleFeatures";
import AntiCheatShowcase from "@/components/AntiCheatShowcase";
import PlatformAvailability from "@/components/PlatformAvailability";
import UnderTheHood from "@/components/UnderTheHood";
import DownloadCta from "@/components/DownloadCta";
import LandingFooter from "@/components/LandingFooter";

export const metadata: Metadata = {
  title: "PolyCheck | Class attendance for PUP",
  description: "Scan your teacher’s QR code to check in. See how PolyCheck saves attendance and get the Android app or use the website.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PolyCheck | Class attendance for PUP",
    description: "Check in to class, see your attendance, and keep class records in one place.",
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-golden focus:text-maroon-dark focus:font-bold"
      >
        Skip to content
      </a>

      <Navbar home />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <HowItWorks />
        <UnderTheHood />
        <ProductStage />
        <BentoFeatures />
        <RoleFeatures />
        <StatusGuide />
        <AntiCheatShowcase />
        <PlatformAvailability />
        <DownloadCta />
      </main>

      <LandingFooter />
    </>
  );
}
