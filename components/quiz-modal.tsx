"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Trophy, Zap } from "lucide-react"
import { Quiz3DIllustration } from "./quiz-3d-illustration"

interface Question {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface QuizModalProps {
  open: boolean
  onClose: () => void
  level: {
    id: number
    title: string
    domain: string
    xp: number
  }
}

const quizData: Record<string, Question[]> = {
  microgravity: [
    {
      question: "What is the primary effect of microgravity on human bone density?",
      options: [
        "Bones become stronger due to increased calcium absorption",
        "Bones lose density at a rate of 1-2% per month",
        "Bones remain unchanged in microgravity",
        "Bones grow longer but thinner",
      ],
      correctAnswer: 1,
      explanation:
        "In microgravity, astronauts lose bone density at approximately 1-2% per month because bones don't need to support body weight, leading to decreased bone formation.",
    },
    {
      question: "How does microgravity affect fluid distribution in the human body?",
      options: [
        "Fluids pool in the lower extremities",
        "Fluids shift toward the head and upper body",
        "Fluid distribution remains the same",
        "All body fluids evaporate faster",
      ],
      correctAnswer: 1,
      explanation:
        "Without gravity pulling fluids downward, body fluids shift toward the head and upper body, causing the characteristic 'puffy face' appearance in astronauts.",
    },
    {
      question: "What happens to muscle mass during extended spaceflight?",
      options: [
        "Muscles grow stronger naturally",
        "Only leg muscles are affected",
        "Astronauts can lose up to 20% of muscle mass",
        "Muscle mass increases due to floating",
      ],
      correctAnswer: 2,
      explanation:
        "Without the constant resistance of gravity, astronauts can lose significant muscle mass, particularly in weight-bearing muscles, requiring daily exercise to maintain strength.",
    },
  ],
  radiation: [
    {
      question: "What type of radiation poses the greatest risk to astronauts in deep space?",
      options: [
        "Ultraviolet radiation from the Sun",
        "Galactic cosmic rays (GCRs)",
        "Radio waves from Earth",
        "Infrared radiation",
      ],
      correctAnswer: 1,
      explanation:
        "Galactic cosmic rays are high-energy particles from outside our solar system that can penetrate spacecraft and cause DNA damage, posing significant health risks.",
    },
    {
      question: "How does space radiation affect DNA?",
      options: [
        "It has no effect on DNA",
        "It only affects RNA, not DNA",
        "It can cause double-strand breaks and mutations",
        "It repairs damaged DNA automatically",
      ],
      correctAnswer: 2,
      explanation:
        "Space radiation can cause double-strand breaks in DNA, leading to mutations, cell death, or cancer if not properly repaired by cellular mechanisms.",
    },
    {
      question: "What is the approximate radiation dose astronauts receive on the ISS per day?",
      options: [
        "Same as on Earth",
        "Equivalent to 1-2 chest X-rays",
        "Equivalent to 5-10 chest X-rays",
        "Equivalent to 100 chest X-rays",
      ],
      correctAnswer: 2,
      explanation:
        "Astronauts on the ISS receive about 150-400 millisieverts per year, roughly equivalent to 5-10 chest X-rays per day, much higher than Earth's surface.",
    },
  ],
  "gene-expression": [
    {
      question: "What percentage of genes show altered expression during spaceflight?",
      options: ["Less than 1%", "About 5-10%", "Approximately 7-10%", "Over 50%"],
      correctAnswer: 2,
      explanation:
        "NASA's Twins Study found that approximately 7-10% of genes showed altered expression patterns during spaceflight, affecting immune function, DNA repair, and metabolism.",
    },
    {
      question: "Which biological process is most affected by changes in gene expression in space?",
      options: ["Digestion", "Immune system function", "Hair growth", "Taste perception"],
      correctAnswer: 1,
      explanation:
        "The immune system shows significant changes in gene expression during spaceflight, potentially making astronauts more susceptible to infections and affecting wound healing.",
    },
    {
      question: "How long do some gene expression changes persist after returning to Earth?",
      options: ["They revert immediately", "A few hours", "Several months to years", "They are permanent"],
      correctAnswer: 2,
      explanation:
        "Some gene expression changes can persist for months or even years after returning to Earth, though most return to normal within weeks to months.",
    },
  ],
  plants: [
    {
      question: "What is the main challenge for plant growth in microgravity?",
      options: [
        "Plants cannot photosynthesize in space",
        "Roots don't know which direction to grow",
        "Plants need soil to survive",
        "Water cannot be absorbed",
      ],
      correctAnswer: 1,
      explanation:
        "Without gravity, plants lose their primary directional cue (gravitropism), making it challenging for roots to grow downward and shoots to grow upward.",
    },
    {
      question: "Which plant was successfully grown and eaten on the ISS?",
      options: ["Tomatoes", "Red romaine lettuce", "Wheat", "Corn"],
      correctAnswer: 1,
      explanation:
        "Red romaine lettuce was successfully grown in the Veggie plant growth system and consumed by astronauts on the ISS, marking a milestone in space agriculture.",
    },
    {
      question: "Why are plants important for long-duration space missions?",
      options: [
        "Only for decoration",
        "They provide oxygen, food, and psychological benefits",
        "They are not important",
        "They help with navigation",
      ],
      correctAnswer: 1,
      explanation:
        "Plants can provide fresh food, generate oxygen, remove CO2, recycle water, and offer psychological benefits, making them crucial for sustainable long-duration missions.",
    },
  ],
  microbiome: [
    {
      question: "How does the spacecraft microbiome differ from Earth environments?",
      options: [
        "It's identical to Earth",
        "No microbes can survive in space",
        "It becomes less diverse and dominated by human-associated microbes",
        "It becomes more diverse",
      ],
      correctAnswer: 2,
      explanation:
        "Spacecraft microbiomes become less diverse over time and are dominated by human-associated microbes due to the closed environment and limited introduction of new species.",
    },
    {
      question: "What happens to bacteria in microgravity?",
      options: [
        "They die immediately",
        "They can become more virulent and resistant to antibiotics",
        "They stop reproducing",
        "They become harmless",
      ],
      correctAnswer: 1,
      explanation:
        "Studies show that some bacteria can become more virulent and develop increased antibiotic resistance in microgravity, posing potential health risks to astronauts.",
    },
    {
      question: "Why is monitoring the spacecraft microbiome important?",
      options: [
        "It's not important",
        "To ensure crew health and prevent equipment degradation",
        "Only for scientific curiosity",
        "To communicate with aliens",
      ],
      correctAnswer: 1,
      explanation:
        "Monitoring the microbiome is crucial for crew health, preventing infections, and protecting equipment from microbial degradation in the closed spacecraft environment.",
    },
  ],
}

export function QuizModal({ open, onClose, level }: QuizModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  const questions = quizData[level.domain] || quizData.microgravity
  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return

    setShowExplanation(true)
    if (selectedAnswer === question.correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setQuizComplete(false)
  }

  const handleClose = () => {
    handleRestart()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {quizComplete ? "Quiz Complete!" : `Level ${level.id}: ${level.title}`}
          </DialogTitle>
          <DialogDescription>
            {quizComplete
              ? `You scored ${score} out of ${questions.length}`
              : `Question ${currentQuestion + 1} of ${questions.length}`}
          </DialogDescription>
        </DialogHeader>

        {!quizComplete ? (
          <div className="space-y-6">
            <Progress value={progress} className="h-2" />

            <Quiz3DIllustration domain={level.domain} questionIndex={currentQuestion} />

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">{question.question}</h3>

              <div className="space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index
                  const isCorrect = index === question.correctAnswer
                  const showResult = showExplanation

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        showResult
                          ? isCorrect
                            ? "border-green-500 bg-green-500/10"
                            : isSelected
                              ? "border-red-500 bg-red-500/10"
                              : "border-border"
                          : isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                      } ${showExplanation ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {showResult && isCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                        {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500" />}
                      </div>
                    </button>
                  )
                })}
              </div>

              {showExplanation && (
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    Explanation
                  </h4>
                  <p className="text-sm text-muted-foreground">{question.explanation}</p>
                </div>
              )}
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleClose}>
                Exit Quiz
              </Button>
              {!showExplanation ? (
                <Button onClick={handleSubmit} disabled={selectedAnswer === null}>
                  Submit Answer
                </Button>
              ) : (
                <Button onClick={handleNext}>
                  {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Quiz"}
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-8">
            <div className="flex justify-center">
              <Trophy className="h-24 w-24 text-accent" />
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-2">
                {score === questions.length
                  ? "Perfect Score!"
                  : score >= questions.length * 0.7
                    ? "Great Job!"
                    : "Keep Learning!"}
              </h3>
              <p className="text-xl text-muted-foreground">
                You answered {score} out of {questions.length} questions correctly
              </p>
            </div>

            <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10">
              <div className="flex items-center justify-center gap-4">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Zap className="h-5 w-5 mr-2" />+{Math.floor((score / questions.length) * level.xp)} XP
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  Score: {Math.floor((score / questions.length) * 100)}%
                </Badge>
              </div>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={handleRestart}>
                Retry Quiz
              </Button>
              <Button onClick={handleClose}>Continue Learning</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
