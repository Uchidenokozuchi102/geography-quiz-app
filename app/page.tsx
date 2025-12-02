"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import LearnMode from "@/components/learn-mode"
import QuizMode from "@/components/quiz-mode"

export default function KoppenClimateApp() {
  const [mode, setMode] = useState<"learn" | "quiz">("learn")

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden">
      {mode === "learn" && (
        <header className="flex-shrink-0 px-4 pt-3 pb-2 animate-in fade-in slide-in-from-top-4 duration-500">
          <h1 className="text-lg font-bold text-center bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            ケッペンの気候区分
          </h1>
        </header>
      )}

      <main className="flex-1 min-h-0 px-3 pb-2">
        {mode === "learn" ? (
          <div key="learn" className="h-full animate-in fade-in slide-in-from-left-8 duration-300">
            <LearnMode />
          </div>
        ) : (
          <div
            key="quiz"
            className="h-full flex flex-col justify-center animate-in fade-in slide-in-from-right-8 duration-300"
          >
            <QuizMode />
          </div>
        )}
      </main>

      {mode === "quiz" && (
        <button
          onClick={() => setMode("learn")}
          className="fixed bottom-4 left-4 glass rounded-full p-2.5 border border-border/50 hover:border-primary/50 backdrop-blur-xl transition-all hover:scale-110 active:scale-95 z-50 group"
          aria-label="学習一覧へ"
        >
          <div className="flex items-center gap-2">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-medium hidden group-hover:inline">学習一覧</span>
          </div>
        </button>
      )}

      {mode === "learn" && (
        <button
          onClick={() => setMode("quiz")}
          className="fixed bottom-4 right-4 glass rounded-full p-2.5 border border-border/50 hover:border-secondary/50 backdrop-blur-xl transition-all hover:scale-110 active:scale-95 z-50 group"
          aria-label="クイズへ"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium hidden group-hover:inline">クイズへ</span>
            <ChevronRight className="w-5 h-5" />
          </div>
        </button>
      )}
    </div>
  )
}
