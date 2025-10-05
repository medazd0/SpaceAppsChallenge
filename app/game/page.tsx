"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { SpaceMap3D } from "@/components/space-map-3d"
import { QuizModal } from "@/components/quiz-modal"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Zap, Map, List, Users, Microscope, Sprout, ArrowLeft } from "lucide-react"

const categories = [
  {
    id: "humans",
    title: "Humans in Space",
    description: "Explore how the human body adapts to space environments",
    icon: Users,
    color: "#8B5CF6",
    levels: [
      {
        id: 1,
        title: "Bone Density Loss",
        description: "Learn how microgravity affects human bone structure and density",
        videoUrl: "/app/videos/Humain/humans-level1-bone-density.mp4",
        difficulty: "Beginner",
        challenges: 5,
        xp: 100,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "humans",
        color: "#8B5CF6",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 2,
        title: "Muscle Atrophy",
        description: "Understand muscle degradation in zero gravity conditions",
        videoUrl: "/videos/humans-level2-muscle-atrophy.mp4",
        difficulty: "Beginner",
        challenges: 6,
        xp: 150,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "humans",
        color: "#8B5CF6",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 3,
        title: "Cardiovascular Changes",
        description: "Study how the heart and blood vessels adapt to space",
        videoUrl: "/videos/humans-level3-cardiovascular.mp4",
        difficulty: "Intermediate",
        challenges: 7,
        xp: 200,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "humans",
        color: "#8B5CF6",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 4,
        title: "Immune System",
        description: "Explore immune response changes during spaceflight",
        videoUrl: "/videos/humans-level4-immune-system.mp4",
        difficulty: "Intermediate",
        challenges: 8,
        xp: 250,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "humans",
        color: "#8B5CF6",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 5,
        title: "Radiation Effects",
        description: "Master understanding of cosmic radiation on human health",
        videoUrl: "/videos/humans-level5-radiation.mp4",
        difficulty: "Advanced",
        challenges: 10,
        xp: 300,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "humans",
        color: "#8B5CF6",
        position: [0, 0, 0] as [number, number, number],
      },
    ],
  },
  {
    id: "microbes",
    title: "Microorganisms",
    description: "Discover how bacteria and microbes behave in space",
    icon: Microscope,
    color: "#EC4899",
    levels: [
      {
        id: 1,
        title: "Bacterial Growth",
        description: "Learn how bacteria multiply differently in microgravity",
        videoUrl: "/videos/microbes-level1-bacterial-growth.mp4",
        difficulty: "Beginner",
        challenges: 5,
        xp: 100,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "microbes",
        color: "#EC4899",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 2,
        title: "Biofilm Formation",
        description: "Understand how microbes form protective biofilms in space",
        videoUrl: "/videos/microbes-level2-biofilm.mp4",
        difficulty: "Beginner",
        challenges: 6,
        xp: 150,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "microbes",
        color: "#EC4899",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 3,
        title: "Antibiotic Resistance",
        description: "Study how space conditions affect bacterial resistance",
        videoUrl: "/videos/microbes-level3-antibiotic-resistance.mp4",
        difficulty: "Intermediate",
        challenges: 7,
        xp: 200,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "microbes",
        color: "#EC4899",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 4,
        title: "Spacecraft Contamination",
        description: "Explore microbial contamination in space habitats",
        videoUrl: "/videos/microbes-level4-contamination.mp4",
        difficulty: "Intermediate",
        challenges: 8,
        xp: 250,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "microbes",
        color: "#EC4899",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 5,
        title: "Extremophiles",
        description: "Master knowledge of extreme-environment microorganisms",
        videoUrl: "/videos/microbes-level5-extremophiles.mp4",
        difficulty: "Advanced",
        challenges: 10,
        xp: 300,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "microbes",
        color: "#EC4899",
        position: [0, 0, 0] as [number, number, number],
      },
    ],
  },
  {
    id: "plants",
    title: "Plants & Agriculture",
    description: "Master plant biology and space farming techniques",
    icon: Sprout,
    color: "#10B981",
    levels: [
      {
        id: 1,
        title: "Photosynthesis in Space",
        description: "Learn how plants perform photosynthesis without gravity",
        videoUrl: "/videos/plants-level1-photosynthesis.mp4",
        difficulty: "Beginner",
        challenges: 5,
        xp: 100,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "plants",
        color: "#10B981",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 2,
        title: "Root Growth Patterns",
        description: "Understand how plant roots grow in microgravity",
        videoUrl: "/videos/plants-level2-root-growth.mp4",
        difficulty: "Beginner",
        challenges: 6,
        xp: 150,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "plants",
        color: "#10B981",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 3,
        title: "Water Management",
        description: "Study hydration systems for space agriculture",
        videoUrl: "/videos/plants-level3-water-management.mp4",
        difficulty: "Intermediate",
        challenges: 7,
        xp: 200,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "plants",
        color: "#10B981",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 4,
        title: "Crop Selection",
        description: "Explore which crops thrive best in space conditions",
        videoUrl: "/videos/plants-level4-crop-selection.mp4",
        difficulty: "Intermediate",
        challenges: 8,
        xp: 250,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "plants",
        color: "#10B981",
        position: [0, 0, 0] as [number, number, number],
      },
      {
        id: 5,
        title: "Closed-Loop Systems",
        description: "Master advanced bioregenerative life support systems",
        videoUrl: "/videos/plants-level5-closed-loop.mp4",
        difficulty: "Advanced",
        challenges: 10,
        xp: 300,
        unlocked: true,
        completed: false,
        score: 0,
        domain: "plants",
        color: "#10B981",
        position: [0, 0, 0] as [number, number, number],
      },
    ],
  },
]

export default function GamePage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[0] | null>(null)
  const [viewMode, setViewMode] = useState<"map" | "list">("map")
  const [selectedLevel, setSelectedLevel] = useState<any>(null)
  const [quizOpen, setQuizOpen] = useState(false)

  const handleLevelClick = (levelId: number) => {
    if (!selectedCategory) return
    const level = selectedCategory.levels.find((l) => l.id === levelId)
    if (level && level.unlocked) {
      setSelectedLevel(level)
      setQuizOpen(true)
    }
  }

  const handleBackToCategories = () => {
    setSelectedCategory(null)
    setViewMode("map")
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        {!selectedCategory ? (
          <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold mb-4">Choose Your Domain</h1>
              <p className="text-xl text-muted-foreground">Select a category to begin your space biology journey</p>
            </div>

            {/* Player Stats */}
            <Card className="mb-12 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Total XP</div>
                    <div className="text-3xl font-bold">1,250</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Level</div>
                    <div className="text-3xl font-bold flex items-center gap-2">
                      5<Badge variant="secondary">Cadet</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Badges Earned</div>
                    <div className="text-3xl font-bold flex items-center gap-2">
                      3
                      <Trophy className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Progress</div>
                    <Progress value={35} className="h-2 mb-2" />
                    <div className="text-sm">35% to next level</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <Card
                    key={category.id}
                    className="hover:border-primary/50 cursor-pointer transition-all hover:scale-105 group"
                    onClick={() => setSelectedCategory(category)}
                  >
                    <CardContent className="pt-8 pb-8 text-center">
                      <div
                        className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform"
                        style={{
                          backgroundColor: `${category.color}20`,
                          color: category.color,
                        }}
                      >
                        <Icon className="h-12 w-12" />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
                      <p className="text-muted-foreground mb-6">{category.description}</p>
                      <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                        <span>{category.levels.length} levels</span>
                        <span className="flex items-center gap-1">
                          <Zap className="h-4 w-4 text-accent" />
                          {category.levels.reduce((sum, level) => sum + level.xp, 0)} XP
                        </span>
                      </div>
                      <Button className="mt-6 w-full" style={{ backgroundColor: category.color }}>
                        Start Learning
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        ) : (
          <>
            <div className="container mx-auto px-4 py-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <Button variant="outline" onClick={handleBackToCategories} className="gap-2 bg-transparent">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Categories
                  </Button>
                  <div>
                    <h1 className="text-4xl font-bold mb-2">{selectedCategory.title}</h1>
                    <p className="text-lg text-muted-foreground">{selectedCategory.description}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "map" ? "default" : "outline"}
                    onClick={() => setViewMode("map")}
                    className="gap-2"
                  >
                    <Map className="h-4 w-4" />
                    3D Map
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    onClick={() => setViewMode("list")}
                    className="gap-2"
                  >
                    <List className="h-4 w-4" />
                    List View
                  </Button>
                </div>
              </div>
            </div>

            {/* 3D Map View */}
            {viewMode === "map" && (
              <div className="relative">
                <SpaceMap3D onLevelClick={handleLevelClick} levels={selectedCategory.levels} />
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm px-6 py-3 rounded-full text-white text-sm">
                  Click on planets to start quizzes • Drag to rotate • Scroll to zoom
                </div>
              </div>
            )}

            {/* List View */}
            {viewMode === "list" && (
              <div className="container mx-auto px-4 pb-12">
                <div className="space-y-6">
                  {selectedCategory.levels.map((level) => (
                    <Card
                      key={level.id}
                      className={`${level.unlocked ? "hover:border-primary/50 cursor-pointer" : "opacity-60"} transition-all`}
                      onClick={() => level.unlocked && handleLevelClick(level.id)}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4 flex-1">
                            <div
                              className="w-16 h-16 rounded-lg flex items-center justify-center"
                              style={{
                                backgroundColor: level.unlocked ? `${level.color}20` : "#333",
                                color: level.unlocked ? level.color : "#666",
                              }}
                            >
                              <Zap className="h-8 w-8" />
                            </div>

                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-xl font-bold">
                                  Level {level.id}: {level.title}
                                </h3>
                                <video src="../videos/Humain/humans-level1-bone-density.mp4" />

                                <Badge
                                  variant={
                                    level.difficulty === "Beginner"
                                      ? "secondary"
                                      : level.difficulty === "Intermediate"
                                        ? "default"
                                        : "destructive"
                                  }
                                >
                                  {level.difficulty}
                                </Badge>
                              </div>
                              <p className="text-muted-foreground mb-3">{level.description}</p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{level.challenges} challenges</span>
                                <span className="flex items-center gap-1">
                                  <Zap className="h-4 w-4 text-accent" />
                                  {level.xp} XP
                                </span>
                                {level.completed && (
                                  <span className="text-primary font-medium">Score: {level.score}%</span>
                                )}
                              </div>
                            </div>
                          </div>

                          <Button disabled={!level.unlocked} variant={level.completed ? "outline" : "default"}>
                            {level.completed ? "Replay" : level.unlocked ? "Start Quiz" : "Locked"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Quiz Modal */}
            {selectedLevel && <QuizModal open={quizOpen} onClose={() => setQuizOpen(false)} level={selectedLevel} />}
          </>
          
        )}
      </main>
    </div>
  )
}
