import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "AI-Powered Healthcare Platform",
    description:
      "Revolutionary diagnostic system using machine learning to detect diseases early and improve patient outcomes.",
    category: "Healthcare",
    funding: "EGP 2.5M",
  },
  {
    id: 2,
    title: "Sustainable Energy Solutions",
    description: "Next-generation solar technology that increases efficiency by 40% while reducing production costs.",
    category: "Clean Energy",
    funding: "EGP 5M",
  },
  {
    id: 3,
    title: "FinTech Payment Gateway",
    description: "Secure, fast, and low-cost international payment processing for emerging markets.",
    category: "FinTech",
    funding: "EGP 3.2M",
  },
  {
    id: 4,
    title: "EdTech Learning Platform",
    description: "Personalized learning experiences powered by AI to help students achieve their full potential.",
    category: "Education",
    funding: "EGP 1.8M",
  },
  {
    id: 5,
    title: "Smart Agriculture System",
    description: "IoT-based farming solutions that optimize crop yields and reduce water consumption by 60%.",
    category: "AgriTech",
    funding: "EGP 4M",
  },
  {
    id: 6,
    title: "Blockchain Supply Chain",
    description: "Transparent and secure supply chain management using blockchain technology.",
    category: "Blockchain",
    funding: "EGP 6M",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Available Investment Projects
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty">
            Discover innovative projects seeking strategic investors to bring their vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/50"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-sm font-bold text-accent">{project.funding}</span>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button
                  variant="ghost"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                >
                  View More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
