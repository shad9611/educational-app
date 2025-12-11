"use client"

import { Menu, Volume2, Star, Rocket, Edit3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-purple-400 via-purple-500 to-purple-600">
      {/* Decorative clouds */}
      <div className="absolute top-10 left-10 w-24 h-12 bg-white/30 rounded-full blur-sm md:w-32 md:h-16" />
      <div className="absolute top-20 right-20 w-32 h-16 bg-white/25 rounded-full blur-sm md:w-40 md:h-20" />
      <div className="absolute top-40 left-1/4 w-28 h-14 bg-white/20 rounded-full blur-sm" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-4 md:p-6">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
          <Menu className="h-6 w-6 md:h-8 md:w-8" />
        </Button>

        <div className="flex items-center gap-2 md:gap-3">
          <span className="text-sm md:text-base text-white font-bold">Progress Stars</span>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 md:h-6 md:w-6 fill-yellow-300 text-yellow-300" />
            ))}
          </div>
          <span className="text-white font-bold text-lg md:text-xl">10/10</span>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-purple-600" />
          </div>
        </div>
      </header>

      {/* Title */}
      <div className="relative z-10 text-center mt-4 md:mt-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white drop-shadow-lg text-balance">
          Leo & Traza
        </h1>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white drop-shadow-lg">Aventuras</h2>

        {/* Current Syllable Badge */}
        <div className="inline-block mt-4 md:mt-6 px-6 py-2 md:px-8 md:py-3 bg-yellow-400 rounded-full shadow-lg">
          <span className="text-base md:text-lg font-bold text-purple-900">Sílaba piloto: MA</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 container mx-auto px-4 mt-8 md:mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center max-w-6xl mx-auto">
          {/* Left Column - Sonidos y Letras */}
          <div className="flex flex-col gap-4 md:gap-6">
            <Link href="/sonidos-letras">
              <Button className="w-full h-16 md:h-20 text-lg md:text-xl font-black bg-lime-500 hover:bg-lime-600 text-white rounded-full shadow-xl border-4 border-white">
                1. Sonidos y Letras
              </Button>
            </Link>

            <Link href="/sonidos-letras/letra/a">
              <Button className="w-full h-20 md:h-24 text-4xl md:text-5xl font-black bg-lime-400 hover:bg-lime-500 text-white rounded-full shadow-xl border-4 border-white flex items-center justify-center gap-3 md:gap-4">
                <Volume2 className="h-8 w-8 md:h-10 md:w-10" />
                A
                <Volume2 className="h-8 w-8 md:h-10 md:w-10" />
              </Button>
            </Link>
          </div>

          {/* Center Column - Monster Character */}
          <div className="flex justify-center items-center">
            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80">
              <Image
                src="/friendly-blue-furry-monster-character-with-big-eye.jpg"
                alt="Personaje Leo"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          {/* Right Column - Sílabas Mágicas */}
          <div className="flex flex-col gap-4 md:gap-6">
            <Link href="/silabas-magicas">
              <Button className="w-full h-16 md:h-20 text-lg md:text-xl font-black bg-sky-400 hover:bg-sky-500 text-white rounded-full shadow-xl border-4 border-white">
                3. Sílabas Mágicas
              </Button>
            </Link>

            <Link href="/lee-escribe">
              <Button className="w-full h-20 md:h-24 text-xl md:text-2xl font-black bg-sky-300 hover:bg-sky-400 text-white rounded-full shadow-xl border-4 border-white flex items-center justify-center gap-3">
                <div className="flex flex-col items-center">
                  <Edit3 className="h-8 w-8 md:h-10 md:w-10 mb-1" />
                  <span className="text-base md:text-lg">Lee y Escribe</span>
                </div>
              </Button>
            </Link>
          </div>
        </div>

        {/* Play Button */}
        <div className="flex justify-center mt-8 md:mt-12 mb-8">
          <Link href="/jugar">
            <Button
              size="lg"
              className="h-20 md:h-24 px-12 md:px-16 text-2xl md:text-3xl font-black bg-orange-400 hover:bg-orange-500 text-white rounded-full shadow-2xl border-4 border-white flex items-center gap-3 md:gap-4"
            >
              <Rocket className="h-8 w-8 md:h-10 md:w-10" />
              ¡A Jugar!
            </Button>
          </Link>
        </div>
      </div>

      {/* Decorative landscape elements */}
      <div className="absolute bottom-0 left-0 right-0 z-0">
        {/* Hills */}
        <div className="relative h-32 md:h-40 lg:h-48">
          {/* Back hills */}
          <div className="absolute bottom-0 left-0 w-full h-24 md:h-32 bg-gradient-to-t from-green-400 to-green-300 rounded-t-[100%]" />

          {/* Decorative trees */}
          <div className="absolute bottom-8 left-[10%] w-12 h-16 md:w-16 md:h-20 bg-green-600 rounded-full opacity-60" />
          <div className="absolute bottom-6 left-[10%] w-3 h-12 md:w-4 md:h-16 bg-green-800 rounded-t-full" />

          <div className="absolute bottom-8 left-[25%] w-14 h-18 md:w-18 md:h-24 bg-green-500 rounded-full opacity-60" />
          <div className="absolute bottom-6 left-[25%] w-3 h-14 md:w-4 md:h-18 bg-green-800 rounded-t-full" />

          <div className="absolute bottom-8 right-[20%] w-16 h-20 md:w-20 md:h-26 bg-green-600 rounded-full opacity-60" />
          <div className="absolute bottom-6 right-[20%] w-4 h-16 md:w-5 md:h-20 bg-green-800 rounded-t-full" />

          <div className="absolute bottom-8 right-[8%] w-12 h-16 md:w-16 md:h-20 bg-green-500 rounded-full opacity-60" />
          <div className="absolute bottom-6 right-[8%] w-3 h-12 md:w-4 md:h-16 bg-green-800 rounded-t-full" />
        </div>
      </div>
    </div>
  )
}
