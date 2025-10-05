"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Sparkles, BookOpen, ExternalLink } from "lucide-react"
import { useState } from "react"

const mockResults = [
  {
    title: "Microgravity-Induced Changes in Bone Density and Calcium Metabolism",
    summary:
      "Research shows that prolonged exposure to microgravity leads to significant bone density loss, with astronauts losing 1-2% of bone mass per month in space.",
    themes: ["Microgravity", "Human Health", "Bone Biology"],
    source: "NASA GeneLab",
    year: 2023,
  },
  {
    title: "Gene Expression Patterns in Arabidopsis Under Spaceflight Conditions",
    summary:
      "Analysis reveals altered expression of stress-response genes in plants grown aboard the ISS, suggesting adaptive mechanisms to space environment.",
    themes: ["Gene Expression", "Plant Biology", "Omics"],
    source: "NASA GeneLab",
    year: 2024,
  },
  {
    title: "Radiation Effects on DNA Repair Mechanisms in Human Cells",
    summary:
      "Cosmic radiation exposure activates specific DNA repair pathways, with implications for long-duration space missions and crew health.",
    themes: ["Radiation", "DNA", "Human Health"],
    source: "NASA GeneLab",
    year: 2023,
  },
]

export default function ExplorerPage() {
  const [query, setQuery] = useState("")

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">AI Knowledge Explorer</h1>
            <p className="text-lg text-muted-foreground">
              Search and explore 300+ space biology research articles with AI-powered semantic search
            </p>
          </div>

          {/* Search Interface */}
          <Card className="mb-8 bg-card/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Ask a question or search for topics..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <Button size="lg" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Search
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
                <Badge variant="secondary">Microgravity</Badge>
                <Badge variant="secondary">Radiation</Badge>
                <Badge variant="secondary">Gene Expression</Badge>
                <Badge variant="secondary">Plants</Badge>
                <Badge variant="secondary">Animals</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Search Results</h2>
              <span className="text-sm text-muted-foreground">{mockResults.length} articles found</span>
            </div>

            {mockResults.map((result, index) => (
              <Card key={index} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{result.title}</CardTitle>
                      <CardDescription className="text-base">{result.summary}</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {result.themes.map((theme, i) => (
                      <Badge key={i} variant="outline">
                        {theme}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {result.source}
                    </span>
                    <span>{result.year}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
