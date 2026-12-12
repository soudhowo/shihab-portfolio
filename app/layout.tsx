import type { Metadata, Viewport } from "next"
import { Archivo_Black, Space_Grotesk, Space_Mono, Schoolbell } from "next/font/google"
import "./globals.css"
import { MusicPlayer } from "@/components/brutal/music-player"

const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" })
const sans = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-sans", display: "swap" })
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono", display: "swap" })
const hand = Schoolbell({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" })

export const metadata: Metadata = {
  title: "Shihab Yousuf · Portfolio",
  description: "Computer Science student at BRAC University, AI enthusiast, footballer and photographer.",
  generator: "Next.js",
  icons: { icon: "/alogo.jpg" },
}

export const viewport: Viewport = {
  themeColor: "#EDEDED",
}

// Runs before paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem('nb-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}}catch(e){}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} ${hand.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        {children}
        <MusicPlayer />
      </body>
    </html>
  )
}
