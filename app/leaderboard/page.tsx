"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, TrendingUp } from "lucide-react"

const leaderboardData = [
  { rank: 1, name: "Alex Chen", xp: 5420, level: 12, badges: 15, trend: "up" },
  { rank: 2, name: "Sarah Johnson", xp: 5180, level: 11, badges: 14, trend: "up" },
  { rank: 3, name: "Marcus Rodriguez", xp: 4950, level: 11, badges: 13, trend: "down" },
  { rank: 4, name: "Emma Wilson", xp: 4720, level: 10, badges: 12, trend: "up" },
  { rank: 5, name: "James Park", xp: 4580, level: 10, badges: 11, trend: "same" },
  { rank: 6, name: "Olivia Brown", xp: 4320, level: 9, badges: 10, trend: "up" },
  { rank: 7, name: "Liam Davis", xp: 4150, level: 9, badges: 9, trend: "down" },
  { rank: 8, name: "Sophia Martinez", xp: 3980, level: 8, badges: 9, trend: "up" },
]

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">Global Leaderboard</h1>
            <p className="text-lg text-muted-foreground">Compete with learners worldwide and climb the ranks</p>
          </div>

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {leaderboardData.slice(0, 3).map((player, index) => {
              const icons = [Trophy, Medal, Award]
              const Icon = icons[index]
              const colors = ["text-accent", "text-secondary", "text-primary"]

              return (
                <Card
                  key={player.rank}
                  className={`text-center ${index === 0 ? "md:order-2 md:scale-105" : index === 1 ? "md:order-1" : "md:order-3"} bg-gradient-to-b from-card to-muted/20`}
                >
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div
                        className={`w-20 h-20 rounded-full bg-muted flex items-center justify-center ${colors[index]}`}
                      >
                        <Icon className="h-10 w-10" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl">{player.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold">{player.xp.toLocaleString()} XP</div>
                      <div className="flex items-center justify-center gap-2">
                        <Badge>Level {player.level}</Badge>
                        <Badge variant="outline">{player.badges} badges</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Full Leaderboard */}
          <Card>
            <CardHeader>
              <CardTitle>All Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboardData.map((player) => (
                  <div
                    key={player.rank}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-12 text-center">
                      <span className="text-2xl font-bold text-muted-foreground">{player.rank}</span>
                    </div>

                    <Avatar className="h-12 w-12">
                      <AvatarFallback>
                        {player.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="font-semibold">{player.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Level {player.level} • {player.badges} badges
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xl font-bold">{player.xp.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">XP</div>
                    </div>

                    <div className="w-8">
                      {player.trend === "up" && <TrendingUp className="h-5 w-5 text-primary" />}
                      {player.trend === "down" && <TrendingUp className="h-5 w-5 text-destructive rotate-180" />}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
