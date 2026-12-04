import { CallShowcase } from "@/components/sections/call-showcase";
import { Hero } from "@/components/sections/hero";
import { SiteHeader } from "@/components/sections/site-header";
import { WorksWith } from "@/components/sections/works-with";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <CallShowcase />
        <WorksWith />
      </main>
    </>
  );
}
