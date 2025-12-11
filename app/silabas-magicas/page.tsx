"use client"

import { ChevronLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const syllables = ["MA", "ME", "MI", "MO", "MU", "PA", "PE", "PI", "PO", "PU", "SA", "SE"]

export default function SilabasMagicasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-500 to-sky-600 p-4 md:p-8">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <ChevronLeft className="h-8 w-8" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg flex items-center gap-3">
          <Sparkles className="h-8 w-8" />
          3. Sílabas Mágicas
        </h1>
      </header>

      {/* Syllables Grid */}
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {syllables.map((syllable) => (
            <Link key={syllable} href={`/silabas-magicas/silaba/${syllable.toLowerCase()}`}>
              <Button className="w-full aspect-square text-4xl md:text-5xl font-black bg-white hover:bg-sky-100 text-sky-600 rounded-3xl shadow-xl border-4 border-sky-300 flex items-center justify-center">
                {syllable}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
