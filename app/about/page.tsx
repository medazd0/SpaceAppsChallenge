import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Rocket, Database, Brain, Gamepad2, Users, Github, ExternalLink } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-12 text-center">
            <Badge className="mb-4">NASA International Space Apps Challenge</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Space Biology Knowledge Engine</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              An open-source educational platform that makes space biology research accessible, engaging, and
              interactive for everyone
            </p>
          </div>

          {/* Mission */}
          <Card className="mb-12 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed">
              <p>
                The Space Biology Knowledge Engine democratizes access to cutting-edge space biology research by
                combining AI-powered knowledge exploration with gamified learning experiences. We transform complex
                scientific literature into interactive, engaging content that inspires the next generation of space
                biologists.
              </p>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-center">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <Brain className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>AI-Powered Search</CardTitle>
                  <CardDescription>
                    Semantic search and knowledge graph queries across 300+ research articles from NASA GeneLab
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Gamepad2 className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle>Gamified Learning</CardTitle>
                  <CardDescription>
                    Interactive challenges, quizzes, and simulations with progression systems and badges
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Users className="h-8 w-8 text-accent mb-2" />
                  <CardTitle>Social Features</CardTitle>
                  <CardDescription>
                    Leaderboards, team formation, and community-driven challenges for collaborative learning
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Database className="h-8 w-8 text-chart-4 mb-2" />
                  <CardTitle>Open Science</CardTitle>
                  <CardDescription>
                    Built on open-source principles with transparent data sources and community contributions
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          {/* Data Sources */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">Data Sources</CardTitle>
              <CardDescription>Our knowledge base is built from authoritative space biology research</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Rocket className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <div className="font-semibold mb-1">NASA GeneLab</div>
                    <div className="text-sm text-muted-foreground">
                      Primary source for spaceflight omics data and research articles on gene expression, microgravity
                      effects, and radiation studies
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Database className="h-6 w-6 text-secondary mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Space Biology Research Partners</div>
                    <div className="text-sm text-muted-foreground">
                      Curated articles from international space agencies and research institutions studying biological
                      adaptations to space
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">Technology</CardTitle>
              <CardDescription>Built with modern web technologies and AI capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Next.js</Badge>
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Tailwind CSS</Badge>
                <Badge variant="secondary">AI SDK</Badge>
                <Badge variant="secondary">Vercel</Badge>
                <Badge variant="secondary">shadcn/ui</Badge>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Join the Mission</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Contribute to open science and help make space biology education accessible to everyone
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="gap-2">
                <Github className="h-5 w-5" />
                View on GitHub
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                <ExternalLink className="h-5 w-5" />
                NASA GeneLab
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
