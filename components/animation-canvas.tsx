"use client"

import { useEffect, useRef, useState } from "react"

interface AnimationCanvasProps {
  isStarted: boolean
  onStart: () => void
  onContinue: () => void
}

export function AnimationCanvas({ isStarted, onStart, onContinue }: AnimationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<any>(null)
  const [showText, setShowText] = useState(false)
  const [showContinueButton, setShowContinueButton] = useState(false)
  const [showSecretLetter, setShowSecretLetter] = useState(false)
  const [secretLetterIndex, setSecretLetterIndex] = useState(0)

  const secretLetters = [
    {
      title: "Carta Secreta #1",
      message:
        "Você é a razão do meu sorriso todos os dias, e é quem invade meus pensamentos a todo momento.",
    },
    {
      title: "Carta Secreta #2",
      message:
        "Você transformou minha vida de maneiras que eu nunca imaginei que fossem possíveis.",
    },
    {
      title: "Carta Secreta #3",
      message:
        "Obrigado por ser você, por me aceitar como eu sou, e por fazer cada dia valer a pena. e eu te amo mais do que eu poderia imaginar ser capaz.",
    },
  ]

  const handleTreeClick = () => {
    setShowSecretLetter(true)
    setSecretLetterIndex((prev) => (prev + 1) % secretLetters.length)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !isStarted) return

    const width = 500
    const height = 700
    canvas.width = width
    canvas.height = height

    // Aguardar as classes estarem disponíveis
    const initializeTree = () => {
      if (!(window as any).Tree) {
        setTimeout(initializeTree, 100)
        return
      }

      // Centralizar a árvore no canvas 500x700
      const centerX = width / 2  // 250
      const offsetY = 50 // Para centralizar verticalmente
      // Offsets: manter tronco onde está (-10) e mover galhos mais para a esquerda
      const trunkOffset = -10
      const branchOffset = trunkOffset - 12 // galhos ~12px mais à esquerda que o tronco
      const bx = (d: number = 0) => centerX + trunkOffset + d // tronco
      const bxc = (d: number = 0) => centerX + branchOffset + d // galhos
      
      // Inicializar a árvore com posição correta da semente
      const opts = {
        seed: {
          x: centerX,
          y: height - offsetY, // 650
          color: "rgb(220, 20, 60)", // Vermelho mais vibrante
          scale: 2,
        },
        branch: [
          [
            bx(0), // posição inicial do tronco
            height - offsetY, // 650
            bx(70), // controle tronco
            height - 400, // 300
            bx(0), // alvo tronco
            height - 450, // 250
            30,
            100,
            [
              [bxc(40), height - 200, bxc(-45), height - 283, bxc(-160), height - 300, 13, 100, [[bxc(-50), height - 265, bxc(-66), height - 270, bxc(-106), height - 305, 2, 40]]],
              [bxc(50), height - 255, bxc(100), height - 344, bxc(180), height - 355, 12, 100, [[bxc(78), height - 300, bxc(148), height - 291, bxc(161), height - 274, 3, 80]]],
              [bxc(39), height - 419, bxc(37), height - 452, bxc(34), height - 483, 3, 40],
              [
                bxc(46), height - 303,
                bxc(-87), height - 453,
                bxc(-172), height - 456,
                9,
                80,
                [
                  [bxc(-73), height - 414, bxc(-117), height - 447, bxc(-129), height - 495, 2, 40],
                  [bxc(-2), height - 355, bxc(-65), height - 385, bxc(-105), height - 370, 4, 60],
                ],
              ],
              [bxc(46), height - 343, bxc(108), height - 448, bxc(178), height - 479, 6, 100, [[bxc(90), height - 407, bxc(146), height - 423, bxc(148), height - 429, 2, 80]]],
            ],
          ],
        ],
        bloom: {
          num: 700,
          width: width,
          height: height,
        },
        footer: {
          width: width,
          height: 5,
          speed: 10,
        },
      }

      const tree = new (window as any).Tree(canvas, width, height, opts)
      animationRef.current = tree

      const runAnimation = async () => {
        const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

        // Aguardar um pouco antes de começar
        await sleep(1000)

        // Animação da semente diminuindo
        while (tree.seed.canScale()) {
          tree.seed.scale(0.95)
          await sleep(10)
        }

        // Animação da semente se movendo para baixo
        while (tree.seed.canMove()) {
          tree.seed.move(0, 2)
          tree.footer.draw()
          await sleep(10)
        }

        // Animação de crescimento da árvore
        do {
          tree.grow()
          await sleep(10)
        } while (tree.canGrow())

        setShowText(true)

        // Animação das flores
        do {
          tree.flower(2)
          await sleep(10)
        } while (tree.canFlower())

        // Fazer snapshot final para preservar a árvore
        tree.snapshot("final", 0, 0, width, height)

        setShowContinueButton(true)

        // Animação de pétalas caindo contínua
        const jumpLoop = async () => {
          while (true) {
            // Não limpar todo o canvas, apenas a área necessária
            const rec = tree.record["final"]
            if (rec) {
              tree.ctx.clearRect(0, 0, tree.width, tree.height)
              tree.ctx.putImageData(rec.image, rec.point.x, rec.point.y)
            }

            tree.jump()
            tree.footer.draw()
            await sleep(25)
          }
        }
        jumpLoop()
      }

      // Iniciar a animação automaticamente quando isStarted for true
      runAnimation()

      // Desenhar semente inicial
      tree.seed.drawSimple()
    }

    initializeTree()

    return () => {
      // Cleanup se necessário
    }
  }, [isStarted])

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center px-4 py-6 md:py-8">
      <div className="relative flex flex-col items-center justify-center gap-6 md:gap-8 w-full max-w-6xl mx-auto">
        <div
          className="relative flex-shrink-0 bg-white/40 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-2xl cursor-pointer hover:shadow-3xl transition-shadow duration-300"
          onClick={handleTreeClick}
        >
          <canvas
            ref={canvasRef}
            className="w-full max-w-[240px] sm:max-w-[300px] md:max-w-[380px] lg:max-w-[450px] h-auto rounded-xl md:rounded-2xl"
            width={500}
            height={700}
          />
        </div>

        {showText && (
          <div className="w-full max-w-4xl space-y-4 md:space-y-6 fade-in">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#C41E3A] montserrat text-center leading-tight drop-shadow-lg mb-6 md:mb-8 px-4">
              Uma Árvore que Cresce com Nosso Amor
            </h2>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6 px-2">
              <div className="group bg-white/80 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-[#FFB3C6]/30 hover:border-[#FF1744]/50">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-3 border-[#FF1744]/30 shadow-lg">
                    <img
                      src="/casal-feliz-em-um-p-r-do-sol-rom-ntico-na-praia--f.jpg"
                      alt="Momento 1"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm md:text-base lg:text-lg text-[#8B1538] leading-relaxed montserrat">
                      Assim como esta árvore floresce e suas pétalas dançam ao vento...
                    </p>
                  </div>
                </div>
              </div>

              <div className="group bg-white/80 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-[#FFB3C6]/30 hover:border-[#FF1744]/50">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-3 border-[#FF1744]/30 shadow-lg">
                    <img
                      src="/casal-rindo-juntos-em-um-caf--aconchegante--luz-na.jpg"
                      alt="Momento 2"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm md:text-base lg:text-lg text-[#8B1538] leading-relaxed montserrat">
                      Nosso amor cresce a cada dia, espalhando mais e mais por cada cantinho...
                    </p>
                  </div>
                </div>
              </div>

              <div className="group bg-white/80 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-[#FFB3C6]/30 hover:border-[#FF1744]/50">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-3 border-[#FF1744]/30 shadow-lg">
                    <img
                      src="/casal-caminhando-de-m-os-dadas-em-um-parque-florid.jpg"
                      alt="Momento 3"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#FF1744] font-semibold italic text-sm md:text-base lg:text-lg leading-relaxed montserrat">
                      Cada pétala que cai representa um momento especial que vivemos juntos, e as que faltam cair são todos os momentos que ainda quero ter ao seu lado!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {showContinueButton && (
              <div className="flex justify-center pt-6 md:pt-8 px-4">
                <button
                  onClick={onContinue}
                  className="group relative inline-flex items-center gap-2 md:gap-3 px-6 py-3 sm:px-8 sm:py-4 md:px-12 md:py-6 bg-gradient-to-r from-[#FF1744] via-[#F50057] to-[#FF1744] bg-size-200 bg-pos-0 hover:bg-pos-100 text-white rounded-full shadow-2xl btn-glow btn-glow-hover transform hover:scale-110 active:scale-95 transition-all duration-500 font-bold text-base sm:text-lg md:text-xl montserrat overflow-hidden"
                >
                  <span className="relative z-10">Continuar Nossa Jornada</span>
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6 relative z-10 group-hover:translate-x-2 transition-transform duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </button>
              </div>
            )}
          </div>
        )}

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
                    {secretLetters[secretLetterIndex].title}
                  </h3>
                  <div className="h-0.5 w-20 md:w-24 bg-gradient-to-r from-transparent via-[#FF1744] to-transparent mx-auto rounded-full" />
                </div>

                <div className="bg-gradient-to-br from-[#FFF5F5] to-[#FFE4E8] rounded-xl md:rounded-2xl p-5 md:p-7 lg:p-8 shadow-inner border border-[#FFB3C6]/30">
                  <p className="text-sm md:text-base lg:text-lg text-[#8B1538] leading-relaxed montserrat">
                    {secretLetters[secretLetterIndex].message}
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
    </div>
  )
}
