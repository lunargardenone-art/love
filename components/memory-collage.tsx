"use client"

import { useEffect, useState } from "react"

export function MemoryCollage() {
  const [timeElapsed, setTimeElapsed] = useState("")
  const [showSecretLetter, setShowSecretLetter] = useState(false)
  const [secretMessage, setSecretMessage] = useState("")

  const secretLetters = [
    {
      message:
        "Lembra daquele dia? quando ficamos pela primeira vez?, soube que minha vida nunca mais seria a mesma. Você iluminou meu mundo de uma forma que eu nunca imaginei ser possível.",
    },
    {
      message:
        "Cada risada sua é como uma melodia que toca no meu coração. Você tem o dom de transformar os dias mais comuns em momentos maravilhosos. Obrigado por escolher eu.",
    },
    {
      message:
        "Quando estamos juntos, sinto que o tempo para. Não importa o que fazemos, desde que seja ao seu lado. Você é meu lar, meu porto seguro, meu tudo.",
    },
    {
      message:
        "Ter você ao meu lado me faz acreditar que tudo é possível. Nosso futuro é lindo de se imaginar porque você está nele. Te amo hoje, amanhã e sempre.",
    },
  ]

  const handlePhotoClick = (index: number) => {
    setSecretMessage(secretLetters[index].message)
    setShowSecretLetter(true)
  }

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

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#FFF5F5] via-[#FFE4E8] to-[#FFF0F5] py-8 md:py-12 lg:py-20 px-4 md:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 text-9xl">💕</div>
        <div className="absolute top-40 right-20 text-7xl">💖</div>
        <div className="absolute bottom-40 left-32 text-8xl">💗</div>
        <div className="absolute bottom-20 right-40 text-6xl">💝</div>
      </div>

      <div className="max-w-6xl mx-auto space-y-12 md:space-y-16 relative z-10">
        <div className="text-center space-y-6 fade-in">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#C41E3A] script drop-shadow-lg mb-4">
              Nossa História
            </h2>
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#FF1744] to-transparent rounded-full" />
          </div>
          <p className="text-xl md:text-2xl text-[#8B1538] montserrat max-w-2xl mx-auto leading-relaxed">
            Cada momento juntos é uma página escrita com amor em nosso livro da vida
          </p>
          <div className="inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-4 bg-white/90 backdrop-blur-md rounded-full shadow-xl border-2 border-[#FFB3C6]/50 transition-all duration-300 cursor-pointer">
            <svg className="w-6 h-6 md:w-7 md:h-7 text-[#FF1744]" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-lg md:text-xl lg:text-2xl font-bold text-[#8B1538] montserrat">{timeElapsed}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center slide-in">
          <div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white/80 hover:border-[#FF1744]/50 transition-all duration-300 cursor-pointer"
            onClick={() => handlePhotoClick(0)}
          >
            <img
              src="/casal-feliz-em-um-p-r-do-sol-rom-ntico-na-praia--f.jpg"
              alt="Primeiro encontro"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#C41E3A]/90 via-[#C41E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <p className="text-white font-bold text-xl montserrat">O Começo de Tudo ✨</p>
            </div>
          </div>
          <div className="space-y-4 md:space-y-5 px-2">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-[#FF1744]/20 to-[#F50057]/20 rounded-full border-2 border-[#FF1744]/40 shadow-md">
              <span className="text-sm md:text-base font-bold text-[#C41E3A] montserrat">Capítulo 1</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#8B1538] montserrat leading-tight">
              O Começo de Tudo
            </h3>
            <p className="text-lg md:text-xl text-[#8B1538]/90 leading-relaxed bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFB3C6]/30 montserrat">
              Não importa quanto tempo passe, ainda vou te amar como se fosse nosso primeiro encontro. Cada momento ao seu lado desde o dia que te voce me encontrou naquele banco, é
              como um sonho que não quero acordar. Você trouxe sentido pra minha vida que eu nem sabia que faltava.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center slide-in">
          <div className="space-y-4 md:space-y-5 px-2 md:order-1">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-[#FF1744]/20 to-[#F50057]/20 rounded-full border-2 border-[#FF1744]/40 shadow-md">
              <span className="text-sm md:text-base font-bold text-[#C41E3A] montserrat">Capítulo 2</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#8B1538] montserrat leading-tight">
              Momentos Inesquecíveis
            </h3>
            <p className="text-lg md:text-xl text-[#8B1538]/90 leading-relaxed bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFB3C6]/30 montserrat">
              Eu consigo me lembrar de cada momento que passamos juntos, e em cada pensamento que tenho, você está lá. Você torna
              cada pedacinho do meu dia melhor, e é só com você que eu quero compartilhar todos os meus sonhos e planos.
              Por que eu sempre serei apaixonado por você, em cada capítulo da nossa história.
            </p>
          </div>
          <div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group md:order-2 border-4 border-white/80 hover:border-[#FF1744]/50 transition-all duration-300 cursor-pointer"
            onClick={() => handlePhotoClick(1)}
          >
            <img
              src="/casal-rindo-juntos-em-um-caf--aconchegante--luz-na.jpg"
              alt="Momentos felizes"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#C41E3A]/90 via-[#C41E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <p className="text-white font-bold text-xl montserrat">Momentos Inesquecíveis 💕</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center slide-in">
          <div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white/80 hover:border-[#FF1744]/50 transition-all duration-300 cursor-pointer"
            onClick={() => handlePhotoClick(2)}
          >
            <img
              src="/casal-caminhando-de-m-os-dadas-em-um-parque-florid.jpg"
              alt="Caminhando juntos"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#C41E3A]/90 via-[#C41E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <p className="text-white font-bold text-xl montserrat">Nosso Hoje 🌸</p>
            </div>
          </div>
          <div className="space-y-4 md:space-y-5 px-2">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-[#FF1744]/20 to-[#F50057]/20 rounded-full border-2 border-[#FF1744]/40 shadow-md">
              <span className="text-sm md:text-base font-bold text-[#C41E3A] montserrat">Capítulo 3</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#8B1538] montserrat leading-tight">
              Nosso Hoje
            </h3>
            <p className="text-lg md:text-xl text-[#8B1538]/90 leading-relaxed bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFB3C6]/30 montserrat">
              Agora estou aqui, só depois de te conhecer descobri o verdadeiro significado do amor, e eu quero te amar. Nada pode curar a saudade que sinto quando não estamos juntos,
              nada me tira essa vontade de querer me aproximar mais e mais de você.
              E nada mata a vontade que tenho de estar juntinho de você, poder te abraçar e nunca mais soltar.
              
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center slide-in">
          <div className="space-y-4 md:space-y-5 px-2 md:order-1">
            <div className="inline-block px-5 py-2 bg-gradient-to-r from-[#FF1744]/20 to-[#F50057]/20 rounded-full border-2 border-[#FF1744]/40 shadow-md">
              <span className="text-sm md:text-base font-bold text-[#C41E3A] montserrat">Para Sempre</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#8B1538] montserrat leading-tight">
              Nosso Futuro
            </h3>
            <p className="text-lg md:text-xl text-[#8B1538]/90 leading-relaxed bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFB3C6]/30 montserrat">
              E quando olho para o futuro, vejo você ao meu lado em cada passo. Penso no seu olhar, e em como quero ser pra sempre o cara que conquistou seus olhos,
              voce é linda e perfeita em cada detalhe e so Deus sabe a sorte que eu tenho de ter você, é literalmente o maior presente que ja ganhei
              e eu quero voce mais presente nos meus dias e quero ser mais presente nos seus.
            </p>
          </div>
          <div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group md:order-2 border-4 border-white/80 hover:border-[#FF1744]/50 transition-all duration-300 cursor-pointer"
            onClick={() => handlePhotoClick(3)}
          >
            <img
              src="/casal-olhando-para-o-horizonte-ao-nascer-do-sol--s.jpg"
              alt="Nosso futuro"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#C41E3A]/90 via-[#C41E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
              <p className="text-white font-bold text-xl montserrat">Nosso Futuro 🌅</p>
            </div>
          </div>
        </div>

        <div className="text-center space-y-8 py-12 md:py-16 fade-in">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-xl rounded-3xl p-10 md:p-12 shadow-2xl border-2 border-[#FFB3C6]/50">
              <div className="text-6xl mb-6">💕</div>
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
                <span className="text-lg md:text-xl font-bold montserrat">Com todo amor, Chaos, ou melhor... seu Amor</span>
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
                  Mensagem Secreta
                </h3>
                <div className="h-0.5 w-20 md:w-24 bg-gradient-to-r from-transparent via-[#FF1744] to-transparent mx-auto rounded-full" />
              </div>

              <div className="bg-gradient-to-br from-[#FFF5F5] to-[#FFE4E8] rounded-xl md:rounded-2xl p-5 md:p-7 lg:p-8 shadow-inner border border-[#FFB3C6]/30">
                <p className="text-sm md:text-base lg:text-lg text-[#8B1538] leading-relaxed montserrat">
                  {secretMessage}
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
