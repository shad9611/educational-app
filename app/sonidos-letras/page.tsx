"use client"

import { ChevronLeft, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const letters = ["A", "E", "I", "O", "U", "M", "P", "S", "L", "T"]

export default function SonidosLetrasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-400 via-lime-500 to-lime-600 p-4 md:p-8">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <ChevronLeft className="h-8 w-8" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg">1. Sonidos y Letras</h1>
      </header>

      {/* Letters Grid */}
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {letters.map((letter) => (
            <Link key={letter} href={`/sonidos-letras/letra/${letter.toLowerCase()}`}>
              <Button className="w-full aspect-square text-5xl md:text-6xl font-black bg-white hover:bg-lime-100 text-lime-600 rounded-3xl shadow-xl border-4 border-lime-300 flex flex-col items-center justify-center gap-2">
                {letter}
                <Volume2 className="h-8 w-8 md:h-10 md:w-10" />
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
