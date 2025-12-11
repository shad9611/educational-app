"use client"

import { ChevronLeft, Edit3, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

export default function LeeEscribePage() {
  const [writing, setWriting] = useState("")

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-400 to-sky-500 p-4 md:p-8">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <ChevronLeft className="h-8 w-8" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg flex items-center gap-3">
          <Edit3 className="h-8 w-8" />
          Lee y Escribe
        </h1>
      </header>

      {/* Writing Area */}
      <div className="container mx-auto max-w-3xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-8 border-sky-300">
          <h2 className="text-2xl md:text-3xl font-bold text-sky-700 mb-6 text-center">Escribe la palabra que ves</h2>

          {/* Image/Word prompt */}
          <div className="bg-sky-50 rounded-2xl p-8 mb-8 text-center">
            <div className="text-6xl mb-4">🐱</div>
            <p className="text-3xl font-black text-sky-600">GATO</p>
          </div>

          {/* Writing input */}
          <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-2xl p-6 border-4 border-yellow-300 mb-8">
            <input
              type="text"
              value={writing}
              onChange={(e) => setWriting(e.target.value.toUpperCase())}
              placeholder="Escribe aquí..."
              className="w-full text-4xl md:text-5xl font-black text-center bg-transparent outline-none text-sky-700 placeholder:text-sky-300"
              maxLength={10}
            />
          </div>

          {/* Letter buttons */}
          <div className="grid grid-cols-5 gap-3 mb-8">
            {["G", "A", "T", "O", "S", "P", "M", "E", "I", "L"].map((letter) => (
              <Button
                key={letter}
                onClick={() => setWriting(writing + letter)}
                className="aspect-square text-3xl font-black bg-sky-400 hover:bg-sky-500 text-white rounded-2xl shadow-lg"
              >
                {letter}
              </Button>
            ))}
          </div>

          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => setWriting("")}
              className="h-14 px-8 text-lg font-bold bg-gray-400 hover:bg-gray-500 text-white rounded-full"
            >
              Borrar
            </Button>
            <Button className="h-14 px-10 text-lg font-bold bg-lime-500 hover:bg-lime-600 text-white rounded-full flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6" />
              Verificar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
