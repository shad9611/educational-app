"use client"

import { ChevronLeft, Volume2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { useParams } from "next/navigation"

export default function SilabaPage() {
  const params = useParams()
  const silaba = params.silaba as string
  const [playing, setPlaying] = useState(false)

  const playSound = () => {
    setPlaying(true)
    setTimeout(() => setPlaying(false), 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-400 to-sky-500 p-4 md:p-8">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8">
        <Link href="/silabas-magicas">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <ChevronLeft className="h-8 w-8" />
          </Button>
        </Link>
        <h1 className="text-2xl md:text-3xl font-black text-white drop-shadow-lg">Practicando sílaba</h1>
      </header>

      {/* Syllable Display */}
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-8 border-sky-400 text-center">
          <div className="text-8xl md:text-[10rem] font-black text-sky-600 mb-8">{silaba.toUpperCase()}</div>

          <Button
            size="lg"
            onClick={playSound}
            className={`h-20 md:h-24 px-12 md:px-16 text-2xl md:text-3xl font-black ${
              playing ? "bg-sky-600" : "bg-sky-500"
            } hover:bg-sky-600 text-white rounded-full shadow-xl flex items-center gap-4 mx-auto`}
          >
            <Volume2 className={`h-10 w-10 ${playing ? "animate-pulse" : ""}`} />
            Escuchar sílaba
          </Button>

          {/* Practice Section */}
          <div className="mt-12">
            <div className="bg-sky-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-sky-700 mb-4">Palabras con {silaba.toUpperCase()}</h3>
              <div className="space-y-3">
                {silaba.toLowerCase() === "ma" && (
                  <>
                    <div className="bg-white rounded-xl p-4 text-2xl font-bold text-sky-700">
                      <span className="text-sky-500">{silaba.toUpperCase()}</span>NO 🖐️
                    </div>
                    <div className="bg-white rounded-xl p-4 text-2xl font-bold text-sky-700">
                      <span className="text-sky-500">{silaba.toUpperCase()}</span>MÁ 👩
                    </div>
                    <div className="bg-white rounded-xl p-4 text-2xl font-bold text-sky-700">
                      <span className="text-sky-500">{silaba.toUpperCase()}</span>PA 🗺️
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <Link href="/silabas-magicas">
            <Button className="mt-8 h-16 px-10 text-xl font-bold bg-sky-500 hover:bg-sky-600 text-white rounded-full flex items-center gap-3 mx-auto">
              <CheckCircle2 className="h-6 w-6" />
              Completar
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
