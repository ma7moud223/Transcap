import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { RegistrationSection } from "@/components/registration-section"
import { ProjectsSection } from "@/components/projects-section"
import { AddIdeaSection } from "@/components/add-idea-section"
import { ConsultingSection } from "@/components/consulting-section"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <RegistrationSection />
      <ProjectsSection />
      <AddIdeaSection />
      <ConsultingSection />
      <Footer />
      <Toaster />
    </main>
  )
}
