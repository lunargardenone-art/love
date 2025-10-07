"use client"

import { useState, useRef, useEffect } from "react"

interface LoveGameProps {
  onYes: () => void
}

export function LoveGame({ onYes }: LoveGameProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [noButtonSize, setNoButtonSize] = useState(1)
  const [attempts, setAttempts] = useState(0)
  const [yesButtonSize, setYesButtonSize] = useState(1)
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const messages = [
    "Oxiiii",
    "Pensa bem...",
    "Ta errado em!!! ",
    "Última chance! ",
    "Pode naum kkkkk ",
    "vishhh",
  ]

  const handleNoHover = () => {
    if (!containerRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const maxX = container.width - 150
    const maxY = container.height - 60

    const newX = Math.random() * maxX
    const newY = Math.random() * maxY

    setNoButtonPosition({ x: newX, y: newY })
    setNoButtonSize(Math.max(0.5, noButtonSize - 0.1))
    setAttempts((prev) => Math.min(prev + 1, messages.length - 1))
    setYesButtonSize((prev) => prev + 0.15)
  }

  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current.getBoundingClientRect()
      setNoButtonPosition({
        x: container.width / 2 + 100,
        y: container.height / 2 - 30,
      })
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen bg-gradient-to-br from-[#FFF5F5] via-[#FFE4E8] to-[#FFF0F5] flex items-center justify-center relative overflow-hidden p-4 md:p-8"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-3xl md:text-5xl opacity-5 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            💕
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-3xl w-full">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-2xl border-2 border-[#FFB3C6]/40">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#C41E3A] montserrat mb-6 md:mb-8 text-center px-2"
            style={{ textShadow: "2px 2px 8px rgba(196, 30, 58, 0.2)" }}
          >
            So uma perguntinha...         Quem ama mais?
          </h1>

          {attempts > 0 && (
            <div className="bg-gradient-to-br from-[#FFF5F5] to-[#FFE4E8] rounded-xl p-4 md:p-6 mb-6 md:mb-8 border border-[#FFB3C6]/30 shadow-lg animate-fadeIn">
              <p className="text-xl sm:text-2xl md:text-3xl text-[#8B1538] montserrat text-center px-2 font-semibold">
                {messages[attempts]}
              </p>
            </div>
          )}

          <div className="relative h-48 sm:h-56 md:h-64 flex items-center justify-center">
            <button
              onClick={onYes}
              className="px-8 py-4 sm:px-10 sm:py-5 md:px-14 md:py-7 bg-gradient-to-r from-[#FF1744] via-[#F50057] to-[#FF1744] bg-size-200 bg-pos-0 hover:bg-pos-100 text-white rounded-full shadow-2xl btn-glow btn-glow-hover transform hover:scale-110 active:scale-95 transition-all duration-500 font-bold text-lg sm:text-xl md:text-2xl montserrat z-20 relative overflow-hidden"
              style={{
                transform: `scale(${yesButtonSize})`,
                transition: "transform 0.3s ease",
              }}
            >
              <span className="relative z-10">Lucas! 💕</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-1000" />
            </button>

            <button
              ref={noButtonRef}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              className="absolute px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 rounded-full shadow-lg font-semibold text-base sm:text-lg md:text-xl montserrat hover:shadow-xl hover:from-gray-400 hover:to-gray-500 transform hover:scale-105 transition-all duration-200 border-2 border-gray-400/50"
              style={{
                left: `${noButtonPosition.x}px`,
                top: `${noButtonPosition.y}px`,
                transform: `scale(${noButtonSize})`,
                transition: "left 0.3s ease, top 0.3s ease, transform 0.3s ease",
              }}
            >
              Leticia
            </button>
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <p className="text-base sm:text-lg md:text-xl text-[#8B1538]/70 italic montserrat px-2">
              (Dica: Só existe uma resposta certa aqui...)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
