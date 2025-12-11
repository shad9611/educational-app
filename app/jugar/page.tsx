"use client"

import { ChevronLeft, Rocket, Star, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const games = [
  { id: 1, name: "Encuentra la letra", icon: "🔍", color: "bg-pink-400" },
  { id: 2, name: "Forma palabras", icon: "🧩", color: "bg-purple-400" },
  { id: 3, name: "Sílabas perdidas", icon: "⭐", color: "bg-yellow-400" },
  { id: 4, name: "Memoria de letras", icon: "🧠", color: "bg-green-400" },
]

export default function JugarPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-400 via-orange-500 to-orange-600 p-4 md:p-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
              <ChevronLeft className="h-8 w-8" />
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg flex items-center gap-3">
            <Rocket className="h-8 w-8" />
            ¡A Jugar!
          </h1>
        </div>

        <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
          <Trophy className="h-6 w-6 text-yellow-300" />
          <span className="text-white font-bold text-lg">250 pts</span>
        </div>
      </header>

      {/* Games Grid */}
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {games.map((game) => (
            <Link key={game.id} href={`/jugar/${game.id}`}>
              <div
                className={`${game.color} rounded-3xl p-8 shadow-xl border-4 border-white hover:scale-105 transition-transform cursor-pointer`}
              >
                <div className="text-center">
                  <div className="text-7xl mb-4">{game.icon}</div>
                  <h3 className="text-2xl md:text-3xl font-black text-white drop-shadow-lg mb-4">{game.name}</h3>
                  <div className="flex justify-center gap-1">
                    {[...Array(3)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 fill-yellow-300 text-yellow-300" />
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
