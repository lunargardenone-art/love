"use client"

import { useEffect, useState } from "react"

export function FinalScreen() {
  const [timeElapsed, setTimeElapsed] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const current = new Date()
      const start = new Date("2025-04-23T12:00:00")
      let seconds = Math.floor((current.getTime() - start.getTime()) / 1000)

      const days = Math.floor(seconds / (3600 * 24))
      seconds %= 3600 * 24
      const hours = Math.floor(seconds / 3600)
        .toString()
        .padStart(2, "0")
      seconds %= 3600
      const minutes = Math.floor(seconds / 60)
        .toString()
        .padStart(2, "0")

      setTimeElapsed(`${days} dias, ${hours}h ${minutes}min`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const memories = [
    {
      title: "Nosso Primeiro Olhar",
      text: "Foi naquele momento que tudo começou. Um simples olhar que mudou completamente nossas vidas.",
      icon: "✨",
    },
    {
      title: "Os Momentos Especiais",
      text: "Cada risada compartilhada, cada abraço apertado, cada 'eu te amo' sussurrado ao pé do ouvido.",
      icon: "💕",
    },
    {
      title: "Nossos Sonhos",
      text: "Construímos castelos no ar e os transformamos em realidade, juntos, passo a passo.",
      icon: "🌟",
    },
    {
      title: "Para Sempre",
      text: "E assim seguimos, escrevendo nossa história, criando memórias que durarão para sempre.",
      icon: "💖",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF5F5] via-[#FFE4E8] to-[#FFF0F5] py-12 px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 text-9xl">💕</div>
        <div className="absolute top-40 right-20 text-7xl">💖</div>
        <div className="absolute bottom-40 left-32 text-8xl">💗</div>
        <div className="absolute bottom-20 right-40 text-6xl">💝</div>
      </div>

      <div className="max-w-4xl mx-auto space-y-12 md:space-y-16 relative z-10">
        <div className="text-center space-y-6 fade-in">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#C41E3A] script drop-shadow-lg mb-4">
              Nossa História de Amor
            </h1>
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#FF1744] to-transparent rounded-full" />
          </div>

          <div className="inline-flex items-center gap-3 md:gap-4 px-6 md:px-8 py-4 bg-white/90 backdrop-blur-md rounded-full shadow-xl border-2 border-[#FFB3C6]/50">
            <svg className="w-7 h-7 md:w-8 md:h-8 text-[#FF1744] animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <div className="text-sm text-[#8B1538] font-semibold montserrat">Juntos há</div>
              <div className="text-xl md:text-2xl font-bold text-[#C41E3A] montserrat">{timeElapsed}</div>
            </div>
          </div>
        </div>

        <div className="space-y-8 md:space-y-10">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="relative fade-in bg-white/80 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-2xl border-2 border-[#FFB3C6]/40 transform hover:scale-105 transition-all duration-500"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="absolute -top-4 -left-4 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#FF1744] to-[#F50057] rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                <span className="text-2xl md:text-3xl">{memory.icon}</span>
              </div>

              <div className="space-y-4 pl-8 md:pl-10">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#C41E3A] montserrat">{memory.title}</h3>
                <p className="text-base md:text-lg lg:text-xl text-[#8B1538]/90 leading-relaxed montserrat">
                  {memory.text}
                </p>
              </div>

              <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#FF1744]/30 animate-pulse"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center space-y-8 py-12 md:py-16 fade-in">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-xl rounded-3xl p-10 md:p-12 shadow-2xl border-2 border-[#FFB3C6]/50">
              <div className="text-6xl mb-6 animate-pulse">💕</div>
              <p className="text-2xl md:text-3xl lg:text-4xl text-[#C41E3A] script leading-relaxed mb-6">
                "Porque estar com você é como estar em casa, não importa onde estejamos"
              </p>
              <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#FF1744] to-transparent mx-auto rounded-full mb-6" />
              <div className="inline-flex items-center gap-3 text-[#FF1744] flex-wrap justify-center">
                <svg className="w-6 h-6 md:w-7 md:h-7 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-lg md:text-xl font-bold montserrat">Com todo amor, Chaos, ou melhor dizendo, Seu amor</span>
                <svg className="w-6 h-6 md:w-7 md:h-7 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
