import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { AnimationClasses } from "@/components/animation-classes"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "SAKI",
  description: "Com amor",
  icons: {
    icon: "/favicon.svg",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body>
        <AnimationClasses />
        {children}
      </body>
    </html>
  )
}
