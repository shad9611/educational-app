"use client"

import { ChevronLeft, Volume2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { useParams } from "next/navigation"

export default function LetraPage() {
  const params = useParams()
  const letra = params.letra as string
  const [playing, setPlaying] = useState(false)

  const playSound = () => {
    setPlaying(true)
    // Simulate sound playing
    setTimeout(() => setPlaying(false), 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-300 via-lime-400 to-lime-500 p-4 md:p-8">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8">
        <Link href="/sonidos-letras">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <ChevronLeft className="h-8 w-8" />
          </Button>
        </Link>
        <h1 className="text-2xl md:text-3xl font-black text-white drop-shadow-lg">Sonido de la letra</h1>
      </header>

      {/* Letter Display */}
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-8 border-lime-400 text-center">
          <div className="text-9xl md:text-[12rem] font-black text-lime-600 mb-8">{letra.toUpperCase()}</div>

          <Button
            size="lg"
            onClick={playSound}
            className={`h-20 md:h-24 px-12 md:px-16 text-2xl md:text-3xl font-black ${
              playing ? "bg-lime-600" : "bg-lime-500"
            } hover:bg-lime-600 text-white rounded-full shadow-xl flex items-center gap-4 mx-auto`}
          >
            <Volume2 className={`h-10 w-10 ${playing ? "animate-pulse" : ""}`} />
            Escuchar sonido
          </Button>

          {/* Practice Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-lime-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-lime-700 mb-4">Traza la letra</h3>
              <div className="aspect-square bg-white rounded-xl border-4 border-dashed border-lime-300 flex items-center justify-center">
                <span className="text-8xl font-black text-lime-200">{letra.toUpperCase()}</span>
              </div>
            </div>

            <div className="bg-lime-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-lime-700 mb-4">Palabras con {letra.toUpperCase()}</h3>
              <div className="space-y-3">
                {letra.toLowerCase() === "a" && (
                  <>
                    <div className="bg-white rounded-xl p-4 text-lg font-bold text-lime-700">Avión ✈️</div>
                    <div className="bg-white rounded-xl p-4 text-lg font-bold text-lime-700">Árbol 🌳</div>
                    <div className="bg-white rounded-xl p-4 text-lg font-bold text-lime-700">Abeja 🐝</div>
                  </>
                )}
                {letra.toLowerCase() !== "a" && (
                  <>
                    <div className="bg-white rounded-xl p-4 text-lg font-bold text-lime-700">Palabra 1</div>
                    <div className="bg-white rounded-xl p-4 text-lg font-bold text-lime-700">Palabra 2</div>
                    <div className="bg-white rounded-xl p-4 text-lg font-bold text-lime-700">Palabra 3</div>
                  </>
                )}
              </div>
            </div>
          </div>

          <Link href="/sonidos-letras">
            <Button className="mt-8 h-16 px-10 text-xl font-bold bg-lime-500 hover:bg-lime-600 text-white rounded-full flex items-center gap-3 mx-auto">
              <CheckCircle2 className="h-6 w-6" />
              Completar
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
