"use client"

import { useParams } from "next/navigation"
import { ChevronLeft, Star, Volume2, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"

const gamesData = {
  "1": {
    name: "Encuentra la letra",
    color: "from-pink-400 to-pink-600",
    instructions: "Escucha el sonido y encuentra la letra correcta",
    type: "find-letter",
  },
  "2": {
    name: "Forma palabras",
    color: "from-purple-400 to-purple-600",
    instructions: "Arrastra las letras para formar la palabra",
    type: "build-word",
  },
  "3": {
    name: "Sílabas perdidas",
    color: "from-yellow-400 to-yellow-600",
    instructions: "Completa la palabra con la sílaba correcta",
    type: "missing-syllable",
  },
  "4": {
    name: "Memoria de letras",
    color: "from-green-400 to-green-600",
    instructions: "Encuentra las parejas de letras",
    type: "memory",
  },
}

// Game 1: Encuentra la letra
const FindLetterGame = () => {
  const [currentLetter, setCurrentLetter] = useState("A")
  const [options, setOptions] = useState(["A", "E", "I", "O"])
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null)

  const letters = ["A", "E", "I", "O", "U", "M", "P", "S", "L", "T"]

  const generateNewRound = () => {
    const randomLetter = letters[Math.floor(Math.random() * letters.length)]
    const wrongLetters = letters.filter((l) => l !== randomLetter)
    const shuffledOptions = [randomLetter, ...wrongLetters.sort(() => Math.random() - 0.5).slice(0, 3)].sort(
      () => Math.random() - 0.5,
    )

    setCurrentLetter(randomLetter)
    setOptions(shuffledOptions)
    setFeedback(null)
  }

  const handleAnswer = (letter: string) => {
    if (letter === currentLetter) {
      setFeedback("correct")
      setScore(score + 10)
      setTimeout(generateNewRound, 1500)
    } else {
      setFeedback("incorrect")
      setTimeout(() => setFeedback(null), 1000)
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="bg-white rounded-3xl p-12 shadow-xl border-4 border-pink-600 inline-block mb-8">
          <Button
            variant="ghost"
            size="lg"
            className="mb-4"
            onClick={() => {
              const utterance = new SpeechSynthesisUtterance(currentLetter)
              utterance.lang = "es-ES"
              speechSynthesis.speak(utterance)
            }}
          >
            <Volume2 className="h-12 w-12 text-pink-600" />
          </Button>
          <p className="text-8xl font-black text-pink-600">{currentLetter}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
        {options.map((letter) => (
          <button
            key={letter}
            onClick={() => handleAnswer(letter)}
            className="bg-white rounded-3xl p-8 shadow-xl border-4 border-pink-600 hover:scale-105 transition-transform"
          >
            <p className="text-6xl font-black text-pink-600">{letter}</p>
          </button>
        ))}
      </div>

      {feedback && (
        <div
          className={`text-center text-4xl font-black ${feedback === "correct" ? "text-green-500" : "text-red-500"}`}
        >
          {feedback === "correct" ? (
            <div className="flex items-center justify-center gap-3">
              <Check className="h-12 w-12" />
              ¡Muy bien!
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <X className="h-12 w-12" />
              Intenta de nuevo
            </div>
          )}
        </div>
      )}

      <div className="text-center text-2xl font-bold text-white">Puntos: {score}</div>
    </div>
  )
}

// Game 2: Forma palabras
const BuildWordGame = () => {
  const words = [
    { word: "CASA", image: "🏠" },
    { word: "GATO", image: "🐱" },
    { word: "SOL", image: "☀️" },
    { word: "LUNA", image: "🌙" },
  ]

  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [selectedLetters, setSelectedLetters] = useState<string[]>([])
  const [availableLetters, setAvailableLetters] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null)

  const currentWord = words[currentWordIndex]

  useEffect(() => {
    const wordLetters = currentWord.word.split("")
    const extraLetters = ["A", "E", "I", "O", "U", "R", "N"].filter((l) => !wordLetters.includes(l)).slice(0, 3)
    const allLetters = [...wordLetters, ...extraLetters].sort(() => Math.random() - 0.5)
    setAvailableLetters(allLetters)
    setSelectedLetters([])
    setFeedback(null)
  }, [currentWordIndex])

  const handleLetterClick = (letter: string, index: number) => {
    setSelectedLetters([...selectedLetters, letter])
    setAvailableLetters(availableLetters.filter((_, i) => i !== index))
  }

  const handleRemoveLetter = (index: number) => {
    const letter = selectedLetters[index]
    setAvailableLetters([...availableLetters, letter])
    setSelectedLetters(selectedLetters.filter((_, i) => i !== index))
  }

  const checkWord = () => {
    const formed = selectedLetters.join("")
    if (formed === currentWord.word) {
      setFeedback("correct")
      setScore(score + 20)
      setTimeout(() => {
        if (currentWordIndex < words.length - 1) {
          setCurrentWordIndex(currentWordIndex + 1)
        } else {
          setCurrentWordIndex(0)
        }
      }, 1500)
    } else {
      setFeedback("incorrect")
      setTimeout(() => setFeedback(null), 1000)
    }
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center">
        <div className="text-9xl mb-4">{currentWord.image}</div>
        <p className="text-3xl font-bold text-white mb-8">Forma la palabra</p>
      </div>

      {/* Selected letters area */}
      <div className="bg-white/20 rounded-3xl p-6 min-h-[120px] border-4 border-white border-dashed">
        <div className="flex justify-center gap-3 flex-wrap">
          {selectedLetters.map((letter, index) => (
            <button
              key={index}
              onClick={() => handleRemoveLetter(index)}
              className="bg-white rounded-2xl w-20 h-20 flex items-center justify-center shadow-lg border-4 border-purple-600"
            >
              <span className="text-4xl font-black text-purple-600">{letter}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Available letters */}
      <div className="flex justify-center gap-3 flex-wrap">
        {availableLetters.map((letter, index) => (
          <button
            key={index}
            onClick={() => handleLetterClick(letter, index)}
            className="bg-purple-300 rounded-2xl w-20 h-20 flex items-center justify-center shadow-lg border-4 border-purple-600 hover:scale-105 transition-transform"
          >
            <span className="text-4xl font-black text-white">{letter}</span>
          </button>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={checkWord}
          disabled={selectedLetters.length === 0}
          className="bg-white text-purple-600 hover:bg-purple-100 text-2xl font-black px-12 py-6 rounded-full"
        >
          Verificar
        </Button>
      </div>

      {feedback && (
        <div
          className={`text-center text-4xl font-black ${feedback === "correct" ? "text-green-400" : "text-red-400"}`}
        >
          {feedback === "correct" ? (
            <div className="flex items-center justify-center gap-3">
              <Check className="h-12 w-12" />
              ¡Excelente!
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <X className="h-12 w-12" />
              Intenta de nuevo
            </div>
          )}
        </div>
      )}

      <div className="text-center text-2xl font-bold text-white">Puntos: {score}</div>
    </div>
  )
}

// Game 3: Sílabas perdidas
const MissingSyllableGame = () => {
  const words = [
    { word: "PELOTA", syllables: ["PE", "LO", "TA"], missing: 1 },
    { word: "MARIPOSA", syllables: ["MA", "RI", "PO", "SA"], missing: 2 },
    { word: "GATO", syllables: ["GA", "TO"], missing: 0 },
    { word: "CASA", syllables: ["CA", "SA"], missing: 1 },
  ]

  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null)
  const [options, setOptions] = useState<string[]>([])

  const currentWord = words[currentWordIndex]

  useEffect(() => {
    const correctSyllable = currentWord.syllables[currentWord.missing]
    const wrongSyllables = ["MA", "PA", "LE", "TA", "SO", "MI", "NO", "RE"]
      .filter((s) => s !== correctSyllable)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2)

    setOptions([correctSyllable, ...wrongSyllables].sort(() => Math.random() - 0.5))
    setFeedback(null)
  }, [currentWordIndex])

  const handleAnswer = (syllable: string) => {
    if (syllable === currentWord.syllables[currentWord.missing]) {
      setFeedback("correct")
      setScore(score + 15)
      setTimeout(() => {
        if (currentWordIndex < words.length - 1) {
          setCurrentWordIndex(currentWordIndex + 1)
        } else {
          setCurrentWordIndex(0)
        }
      }, 1500)
    } else {
      setFeedback("incorrect")
      setTimeout(() => setFeedback(null), 1000)
    }
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center">
        <p className="text-3xl font-bold text-white mb-8">Completa la palabra</p>

        <div className="flex justify-center gap-2 mb-8">
          {currentWord.syllables.map((syllable, index) => (
            <div
              key={index}
              className={`${
                index === currentWord.missing ? "bg-white/20 border-dashed" : "bg-white"
              } rounded-2xl w-24 h-24 flex items-center justify-center shadow-lg border-4 border-yellow-600`}
            >
              <span className="text-4xl font-black text-yellow-600">
                {index === currentWord.missing ? "?" : syllable}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {options.map((syllable, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(syllable)}
            className="bg-yellow-300 rounded-3xl p-6 shadow-xl border-4 border-yellow-600 hover:scale-105 transition-transform"
          >
            <span className="text-4xl font-black text-yellow-700">{syllable}</span>
          </button>
        ))}
      </div>

      {feedback && (
        <div
          className={`text-center text-4xl font-black ${feedback === "correct" ? "text-green-400" : "text-red-400"}`}
        >
          {feedback === "correct" ? (
            <div className="flex items-center justify-center gap-3">
              <Check className="h-12 w-12" />
              ¡Perfecto!
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <X className="h-12 w-12" />
              Intenta de nuevo
            </div>
          )}
        </div>
      )}

      <div className="text-center text-2xl font-bold text-white">Puntos: {score}</div>
    </div>
  )
}

// Game 4: Memoria de letras
const MemoryGame = () => {
  const letters = ["A", "E", "I", "O", "U", "M", "P", "S"]
  const [cards, setCards] = useState<Array<{ letter: string; isFlipped: boolean; isMatched: boolean }>>([])
  const [flippedIndices, setFlippedIndices] = useState<number[]>([])
  const [score, setScore] = useState(0)

  useEffect(() => {
    const doubledLetters = [...letters, ...letters]
      .sort(() => Math.random() - 0.5)
      .map((letter) => ({ letter, isFlipped: false, isMatched: false }))
    setCards(doubledLetters)
  }, [])

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) {
      return
    }

    const newCards = [...cards]
    newCards[index].isFlipped = true
    setCards(newCards)

    const newFlippedIndices = [...flippedIndices, index]
    setFlippedIndices(newFlippedIndices)

    if (newFlippedIndices.length === 2) {
      const [first, second] = newFlippedIndices

      if (cards[first].letter === cards[second].letter) {
        setTimeout(() => {
          const updatedCards = [...newCards]
          updatedCards[first].isMatched = true
          updatedCards[second].isMatched = true
          setCards(updatedCards)
          setFlippedIndices([])
          setScore(score + 20)
        }, 800)
      } else {
        setTimeout(() => {
          const updatedCards = [...newCards]
          updatedCards[first].isFlipped = false
          updatedCards[second].isFlipped = false
          setCards(updatedCards)
          setFlippedIndices([])
        }, 1000)
      }
    }
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="grid grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <button
            key={index}
            onClick={() => handleCardClick(index)}
            className={`${
              card.isMatched ? "bg-green-400" : card.isFlipped ? "bg-white" : "bg-green-600"
            } rounded-2xl aspect-square flex items-center justify-center shadow-lg border-4 border-green-700 hover:scale-105 transition-all`}
          >
            <span
              className={`text-5xl font-black ${
                card.isFlipped || card.isMatched ? "text-green-600" : "text-transparent"
              }`}
            >
              {card.isFlipped || card.isMatched ? card.letter : "?"}
            </span>
          </button>
        ))}
      </div>

      <div className="text-center text-2xl font-bold text-white">Puntos: {score}</div>
    </div>
  )
}

export default function GamePage() {
  const params = useParams()
  const gameId = params.id as string
  const gameInfo = gamesData[gameId as keyof typeof gamesData]

  if (!gameInfo) {
    return <div>Juego no encontrado</div>
  }

  const renderGame = () => {
    switch (gameInfo.type) {
      case "find-letter":
        return <FindLetterGame />
      case "build-word":
        return <BuildWordGame />
      case "missing-syllable":
        return <MissingSyllableGame />
      case "memory":
        return <MemoryGame />
      default:
        return null
    }
  }

  return (
    <div className={`min-h-screen bg-gradient-to-b ${gameInfo.color} p-4 md:p-8`}>
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/jugar">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
              <ChevronLeft className="h-8 w-8" />
            </Button>
          </Link>
          <h1 className="text-2xl md:text-4xl font-black text-white drop-shadow-lg">{gameInfo.name}</h1>
        </div>

        <div className="flex items-center gap-2">
          {[...Array(3)].map((_, i) => (
            <Star key={i} className="h-6 w-6 fill-yellow-300 text-yellow-300" />
          ))}
        </div>
      </header>

      {/* Instructions */}
      <div className="text-center mb-8">
        <p className="text-xl md:text-2xl font-bold text-white bg-white/20 rounded-full px-6 py-3 inline-block">
          {gameInfo.instructions}
        </p>
      </div>

      {/* Game Content */}
      {renderGame()}
    </div>
  )
}
