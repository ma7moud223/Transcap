import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingUp, Users } from "lucide-react"

const services = [
  {
    icon: Lightbulb,
    title: "Strategic Planning",
    description:
      "Expert guidance on business strategy, market positioning, and growth planning to maximize your investment potential.",
  },
  {
    icon: TrendingUp,
    title: "Financial Advisory",
    description:
      "Comprehensive financial analysis, valuation services, and investment structuring to optimize returns and minimize risks.",
  },
  {
    icon: Users,
    title: "Network Access",
    description:
      "Connect with our extensive network of investors, mentors, and industry experts to accelerate your project growth.",
  },
]

export function ConsultingSection() {
  return (
    <section id="consulting" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Consulting Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty">
            Professional advisory services to help you make informed investment decisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary/50 text-center"
              >
                <CardHeader>
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
