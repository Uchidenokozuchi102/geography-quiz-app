"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { studyData } from "@/lib/data"

export default function LearnMode() {
  const [selectedClimate, setSelectedClimate] = useState<string | null>(null)

  const selectedData = studyData.find((item) => item.code === selectedClimate)

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto pb-20">
        {/* Climate Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {studyData.map((climate, index) => (
            <div
              key={climate.code}
              onClick={() => setSelectedClimate(climate.code)}
              style={{ animationDelay: `${index * 50}ms` }}
              className="glass rounded-lg p-4 cursor-pointer border border-border/50 hover:border-primary/50 transition-all group hover:scale-105 hover:-translate-y-1 animate-in fade-in zoom-in-95 duration-300"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                  {climate.code}
                </span>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-semibold text-base mb-1.5 text-balance">{climate.name}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2">{climate.feature}</p>
            </div>
          ))}
        </div>

        {selectedData && (
          <div
            onClick={() => setSelectedClimate(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 max-w-2xl w-full border border-primary/30 neon-glow animate-modal-entry"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-4xl font-bold text-primary mb-2 inline-block">{selectedData.code}</span>
                  <h2 className="text-xl font-bold">{selectedData.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedClimate(null)}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-destructive/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-accent mb-1.5">特徴</h3>
                  <p className="text-sm text-foreground/90 leading-relaxed">{selectedData.feature}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-accent mb-1.5">ポイント</h3>
                  <p className="text-sm text-foreground/90 leading-relaxed">{selectedData.point}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedClimate(null)}
                className="mt-6 w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                閉じる
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
