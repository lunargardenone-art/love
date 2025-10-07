"use client"

import { useRef, useState } from "react"
import { AnimationCanvas } from "@/components/animation-canvas"
import { InitialScreen } from "@/components/initial-screen"
import { MemoryCollage } from "@/components/memory-collage"
import { LoveGame } from "@/components/love-game"
import { Fireworks } from "@/components/fireworks"

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<"initial" | "tree" | "game" | "fireworks" | "final">("initial")
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleStart = () => {
    setCurrentScreen("tree")
  }

  const handleContinue = () => {
    setCurrentScreen("game")
  }

  const handleGameYes = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(console.error)
    }
    setCurrentScreen("fireworks")
    setTimeout(() => {
      setCurrentScreen("final")
    }, 19000) // 30 segundos
  }

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {currentScreen === "initial" && <InitialScreen onStart={handleStart} />}

      {currentScreen === "tree" && (
        <div className="w-full min-h-screen bg-gradient-to-br from-[#FFF5F5] via-[#FFE4E8] to-[#FFF0F5] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 text-6xl opacity-10 animate-pulse">💕</div>
            <div className="absolute top-32 right-20 text-4xl opacity-10 animate-pulse delay-100">💖</div>
            <div className="absolute bottom-20 left-32 text-5xl opacity-10 animate-pulse delay-200">💗</div>
            <div className="absolute bottom-40 right-40 text-3xl opacity-10 animate-pulse delay-300">💝</div>
          </div>
          <AnimationCanvas isStarted={true} onStart={handleStart} onContinue={handleContinue} />
        </div>
      )}

  {currentScreen === "game" && <LoveGame onYes={handleGameYes} />}

      {currentScreen === "fireworks" && (
        <div className="w-full min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
          <Fireworks />
          <div className="relative z-10 text-center fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-white script mb-4 drop-shadow-2xl">Eu Sabia💕</h1>
            <p className="text-2xl md:text-3xl text-white/90 serif drop-shadow-lg">Você é a melhor parte de mim.</p>
          </div>
        </div>
      )}

      {currentScreen === "final" && <MemoryCollage />}
    </>
  )
}
