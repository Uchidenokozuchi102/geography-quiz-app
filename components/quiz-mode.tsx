"use client"

import { useState, useEffect } from "react"
import { Check, X, ArrowRight } from "lucide-react"
import { quizData } from "@/lib/data"
import ClimateChart from "@/components/climate-chart"

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function QuizMode() {
  const [currentQuestion, setCurrentQuestion] = useState(quizData[0])
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([])

  useEffect(() => {
    const randomQuestion = quizData[Math.floor(Math.random() * quizData.length)]
    setCurrentQuestion(randomQuestion)
    setShuffledOptions(shuffleArray(randomQuestion.options))
  }, [])

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return

    setSelectedAnswer(answer)
    const correct = answer === currentQuestion.answer
    setIsCorrect(correct)
    setShowExplanation(true)
  }

  const handleNext = () => {
    const nextQuestion = quizData[Math.floor(Math.random() * quizData.length)]
    setCurrentQuestion(nextQuestion)
    setShuffledOptions(shuffleArray(nextQuestion.options))
    setSelectedAnswer(null)
    setIsCorrect(null)
    setShowExplanation(false)
  }

  return (
    <div className="flex flex-col gap-2 w-full px-4 max-w-md mx-auto h-full justify-center">
      <div
        key={currentQuestion.city}
        className="glass rounded-2xl p-3 border border-border/50 flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-300"
      >
        <h2 className="text-sm font-bold text-center text-balance flex-shrink-0">この都市の気候区分は？</h2>

        <div className="p-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg border border-primary/30 flex-shrink-0">
          <p className="text-base sm:text-lg font-bold text-center">{currentQuestion.city}</p>
        </div>

        <div className="w-full h-[55vh] min-h-[300px] my-2">
          <ClimateChart data={currentQuestion.data} />
        </div>

        <div className="grid grid-cols-2 gap-2 flex-shrink-0">
          {shuffledOptions.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              disabled={selectedAnswer !== null}
              className={`h-11 rounded-lg font-bold text-base transition-all border-2 ${
                selectedAnswer === option
                  ? isCorrect
                    ? "bg-green-500/20 border-green-500 text-green-400"
                    : "bg-red-500/20 border-red-500 text-red-400"
                  : selectedAnswer && option === currentQuestion.answer
                    ? "bg-green-500/20 border-green-500 text-green-400"
                    : "glass border-border/50 hover:border-primary/50"
              } ${selectedAnswer ? "cursor-not-allowed" : "hover:scale-105 active:scale-95"}`}
            >
              <div className="flex items-center justify-center gap-2">
                {selectedAnswer === option && (
                  <div className="animate-in zoom-in-0 spin-in-180 duration-300">
                    {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                  </div>
                )}
                {selectedAnswer && option === currentQuestion.answer && selectedAnswer !== option && (
                  <div className="animate-in zoom-in-0 spin-in-180 duration-300">
                    <Check className="w-4 h-4" />
                  </div>
                )}
                <span>{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {showExplanation && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <div
            className={`glass rounded-2xl p-5 max-w-lg w-full border-2 animate-modal-entry ${
              isCorrect ? "border-green-500/50 neon-glow" : "border-red-500/50"
            }`}
          >
            <div className="mb-4">
              <h3 className={`text-xl font-bold mb-2 ${isCorrect ? "text-green-400" : "text-red-400"}`}>
                {isCorrect ? "✓ 正解！" : "✗ 不正解"}
              </h3>
              <p className="text-sm text-foreground/90 leading-relaxed">{currentQuestion.description}</p>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold flex items-center justify-center gap-2 neon-glow hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>次の問題へ</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
