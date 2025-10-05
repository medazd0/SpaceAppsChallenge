"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Sparkles } from "lucide-react"
import { Hero3DSpace } from "./hero-3d-space"
import { Suspense } from "react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a2332] via-[#0f1419] to-background">
      <Suspense fallback={null}>
        <Hero3DSpace />
      </Suspense>

      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/80 pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm text-primary">NASA International Space Apps Challenge</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          Explore the Frontiers of
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
            Space Biology
          </span>
        </h1>

        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Discover insights from 300+ research articles on microgravity, radiation, microbiomes, and spaceflight
          adaptations through AI-powered exploration and gamified learning
        </p>

        {/* AI Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Ask anything... e.g., How does spaceflight affect bone loss?"
              className="pl-12 pr-32 h-14 text-lg bg-card/50 backdrop-blur border-border/50"
            />
            <Button className="absolute right-2 top-1/2 -translate-y-1/2">Search</Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/explorer">
            <Button size="lg" className="gap-2">
              Start Exploring
              <Sparkles className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/game">
            <Button size="lg" variant="outline" className="gap-2 bg-card/30 backdrop-blur">
              Play the Game
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
