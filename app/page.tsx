import { Navigation } from "@/components/navigation"
import { CursorTrail } from "@/components/cursor-trail"
import { HeroSection } from "@/components/hero-section"
import { WaveDivider } from "@/components/wave-divider"
import { AboutSection } from "@/components/about-section"
import { JourneySection } from "@/components/journey-section"
import { ExperienceSection } from "@/components/experience-section"
import { StrengthsSection } from "@/components/strengths-section"
import { RolesSection } from "@/components/roles-section"
import { CredentialsSection } from "@/components/credentials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <CursorTrail />
      <Navigation />
      <HeroSection />
      <WaveDivider color="#0038a8" />
      <AboutSection />
      <WaveDivider color="#ce1126" flip />
      <JourneySection />
      <WaveDivider color="#fcd116" />
      <ExperienceSection />
      <WaveDivider color="#0038a8" flip />
      <StrengthsSection />
      <WaveDivider color="#ce1126" />
      <RolesSection />
      <WaveDivider color="#fcd116" flip />
      <CredentialsSection />
      <WaveDivider color="#0038a8" />
      <ContactSection />
      <Footer />
    </main>
  )
}
