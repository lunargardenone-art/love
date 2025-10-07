"use client"

import { useEffect, useState } from "react"

export function LoveLetter() {
  const [displayText, setDisplayText] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  const fullText = `
    <p>Quando eu envelhecer, ainda vou te amar como se fosse nosso primeiro encontro,</p>
    <p>Sentado à mesa, enviando mensagens para você,</p>
    <p>Com a luz suave da lâmpada, enquanto a chuva bate na janela,</p>
    <p>Levando horas para escrever um simples "sinto sua falta",</p>
    <p>Meu coração é como um campo selvagem,</p>
    <p>Às vezes com estrelas cadentes, às vezes com cavalos galopando.</p>
    <br />
    <p>Quando há lua no céu,</p>
    <p>Eu sonho sonhos cheios de curvas e voltas,</p>
    <p>E em cada esquina, você está lá,</p>
    <p>Você sorri para mim,</p>
    <p>E quando acordo, fico o dia todo pensando em você.</p>
    <br />
    <p>Agora estou aqui, sob um céu cheio de estrelas,</p>
    <p>Com flores vermelhas caindo dos galhos,</p>
    <p>Só depois de me embriagar descobri o sabor do vinho,</p>
    <p>Nada pode curar a saudade que sinto de você.</p>
  `

  useEffect(() => {
    let progress = 0
    const speed = 75

    const typeWriter = () => {
      if (progress < fullText.length) {
        const current = fullText.charAt(progress)
        if (current === "<") {
          // Skip over HTML tags
          progress = fullText.indexOf(">", progress) + 1
        } else {
          progress++
        }

        const currentText = fullText.substring(0, progress)
        const cursor = progress & 1 ? "_" : ""
        setDisplayText(currentText + cursor)

        setTimeout(typeWriter, speed)
      } else {
        setDisplayText(fullText)
        setIsComplete(true)
      }
    }

    typeWriter()
  }, [fullText])

  return (
    <div className="absolute w-[400px] h-[425px] left-[60px] top-[80px] text-[16px] text-[#8B0000] leading-relaxed font-medium">
      <div dangerouslySetInnerHTML={{ __html: displayText }} />
    </div>
  )
}
