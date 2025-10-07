"use client"

import { useState } from "react"

interface InitialScreenProps {
  onStart: () => void
}

export function InitialScreen({ onStart }: InitialScreenProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [showSecretLetter, setShowSecretLetter] = useState(false)

  const handleTitleClick = () => {
    setShowSecretLetter(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#FFF5F5] via-[#FFE4E8] to-[#FFF0F5] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#FF1744]/5"
            style={{
              width: Math.random() * 100 + 20 + "px",
              height: Math.random() * 100 + 20 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center space-y-8 md:space-y-12 px-4 max-w-2xl mx-auto relative z-10">
        <div className="flex justify-center">
          <button
            onClick={onStart}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative group cursor-pointer transition-all duration-500 hover:scale-110"
            style={{
              filter: isHovered
                ? "drop-shadow(0 20px 40px rgba(255, 23, 68, 0.6)) drop-shadow(0 0 60px rgba(245, 0, 87, 0.4))"
                : "drop-shadow(0 10px 20px rgba(255, 23, 68, 0.3))",
            }}
          >
            <svg
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 transition-all duration-500"
              viewBox="0 0 100 100"
              style={{
                filter: isHovered ? "drop-shadow(0 20px 40px rgba(255, 23, 68, 0.5))" : "none",
                transform: isHovered ? "scale(1.1)" : "scale(1)",
              }}
            >
              <defs>
                <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#FF1744", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#F50057", stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <path
                d="M50,90 C50,90 15,65 15,45 C15,30 25,25 35,30 C40,33 45,40 50,50 C55,40 60,33 65,30 C75,25 85,30 85,45 C85,65 50,90 50,90 Z"
                fill="url(#heartGradient)"
                className="animate-pulse"
              />
            </svg>

            {isHovered && (
              <>
                <div className="absolute inset-0 rounded-full border-4 border-[#FF1744]/30 animate-ping" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-[#F50057]/20 animate-ping"
                  style={{ animationDelay: "0.3s" }}
                />
              </>
            )}
          </button>
        </div>

        <div className="space-y-3 md:space-y-4 fade-in" style={{ animationDelay: "0.3s" }}>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#C41E3A] script cursor-pointer hover:text-[#FF1744] transition-colors duration-300"
            onClick={handleTitleClick}
          >
            Leticia
          </h1>
          <div className="h-1 w-32 md:w-40 bg-gradient-to-r from-transparent via-[#FF1744] to-transparent mx-auto rounded-full" />
        </div>

        <p
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#8B1538] font-light tracking-wide fade-in montserrat px-4"
          style={{ animationDelay: "0.6s" }}
        >
          Uma jornada especial preparada com todo carinho
        </p>
      </div>

      {showSecretLetter && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setShowSecretLetter(false)}
        >
          <div
            className="relative bg-white/90 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-12 max-w-2xl w-full shadow-2xl border-2 border-[#FFB3C6]/40 transform animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative text-center space-y-5 md:space-y-7">
              <div className="text-6xl md:text-7xl">💌</div>

              <div className="space-y-3 md:space-y-4">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#C41E3A] montserrat">
                  Para Você, Leticia
                </h3>
                <div className="h-0.5 w-20 md:w-24 bg-gradient-to-r from-transparent via-[#FF1744] to-transparent mx-auto rounded-full" />
              </div>

              <div className="bg-gradient-to-br from-[#FFF5F5] to-[#FFE4E8] rounded-xl md:rounded-2xl p-5 md:p-7 lg:p-8 shadow-inner border border-[#FFB3C6]/30">
                <p className="text-sm md:text-base lg:text-lg text-[#8B1538] leading-relaxed montserrat">
                  Oiiii meu amoooor, tentei fazer o melhor que consegui pra te surpreender. Espero que vc ache esse textinho,
                  clique em tudo que chamar sua atenção. Você é
                  especial demais para mim, e quero que sinta o amor que tenho por você em cada página desta
                  historia. 
                </p>
              </div>

              <button
                onClick={() => setShowSecretLetter(false)}
                className="group relative inline-flex items-center gap-2 px-6 py-3 md:px-10 md:py-4 bg-gradient-to-r from-[#FF1744] via-[#F50057] to-[#FF1744] bg-size-200 bg-pos-0 hover:bg-pos-100 text-white rounded-full shadow-xl btn-glow btn-glow-hover transform hover:scale-105 active:scale-95 transition-all duration-500 font-bold text-sm md:text-base lg:text-lg montserrat overflow-hidden"
              >
                <span className="relative z-10">Fechar</span>
                <svg className="w-4 h-4 md:w-5 md:h-5 relative z-10" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
