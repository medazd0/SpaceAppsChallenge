"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Atom, Radiation, Dna, Leaf, Users, ArrowRight } from "lucide-react"
import Link from "next/link"

const themes = [
  {
    icon: Atom,
    title: "Microgravity Effects",
    description: "Explore how reduced gravity impacts biological systems, from cellular processes to organ function",
    articles: 87,
    color: "text-primary",
  },
  {
    icon: Radiation,
    title: "Radiation Risks",
    description: "Understand cosmic radiation effects on DNA, cells, and long-term health in space environments",
    articles: 64,
    color: "text-secondary",
  },
  {
    icon: Dna,
    title: "Gene Expression",
    description: "Discover how spaceflight alters gene expression patterns and molecular mechanisms",
    articles: 92,
    color: "text-accent",
  },
  {
    icon: Leaf,
    title: "Plant Adaptations",
    description: "Learn about plant growth, development, and survival strategies in space conditions",
    articles: 45,
    color: "text-chart-4",
  },
  {
    icon: Users,
    title: "Microbiomes",
    description: "Study microbial communities and their behavior in spacecraft and space habitats",
    articles: 38,
    color: "text-chart-5",
  },
]

export function FeaturedThemes() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Research Themes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dive into curated collections of space biology research across key scientific domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {themes.map((theme, index) => {
            const Icon = theme.icon
            return (
              <Card
                key={index}
                className="group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur"
              >
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${theme.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{theme.title}</CardTitle>
                  <CardDescription>{theme.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{theme.articles} articles</span>
                    <Button variant="ghost" size="sm" className="gap-2 group-hover:gap-3 transition-all">
                      Explore
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/explorer">
            <Button variant="outline" size="lg">
              View All Themes
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
