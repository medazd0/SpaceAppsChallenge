"use client"

import { Card, CardContent } from "@/components/ui/card"
import { FileText, Users, Trophy, Sparkles } from "lucide-react"

const stats = [
  {
    icon: FileText,
    value: "300+",
    label: "Research Articles",
    description: "From NASA GeneLab and partners",
  },
  {
    icon: Users,
    value: "10K+",
    label: "Active Learners",
    description: "Exploring space biology",
  },
  {
    icon: Trophy,
    value: "50+",
    label: "Challenges",
    description: "Gamified learning levels",
  },
  {
    icon: Sparkles,
    value: "AI-Powered",
    label: "Knowledge Engine",
    description: "Semantic search & insights",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center bg-card/50 backdrop-blur border-border/50">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm font-medium mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
