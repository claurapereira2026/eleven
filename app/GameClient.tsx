'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { players, Player } from '@/lib/players'
import {
  getTodaysPlayer,
  getDateString,
  getDisplayDate,
  compareGuess,
  generateEmojiRow,
  generateShareText,
  CellResult,
} from '@/lib/puzzle'

const MAX_GUESSES = 8
const COLUMN_HEADERS = ['Club', 'Nationality', 'Position', 'Age', 'Shirt', 'Goals']
const COLUMN_HEADERS_SHORT = ['Club', 'Nat.', 'Pos.', 'Age', '#', 'Gls']

interface GameState {
  guesses: string[]
  gameOver: boolean
  won: boolean
  emojiGrid: string[][]
}

function getStorageKey(): string {
  return `eleven_game_${getDateString()}`
}

function loadGameState(): GameState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(getStorageKey())
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function saveGameState(state: GameState): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(getStorageKey(), JSON.stringify(state))
}

function StatusBadge({ result }: { result: CellResult }) {
  const arrow = result.direction === 'up' ? ' ↑' : result.direction === 'down' ? ' ↓' : ''

  const bgStyle =
    result.status === 'correct'
      ? { background: 'linear-gradient(135deg, #00c875, #00a861)' }
      : result.status === 'close'
        ? { background: 'rgba(255, 165, 0, 0.9)' }
        : { background: 'rgba(255, 51, 102, 0.85)' }

  return (
    <div
      className="flex h-full min-h-[40px] items-center justify-center rounded-lg px-0.5 py-1 text-center text-[10px] font-semibold text-white sm:min-h-[44px] sm:px-1 sm:py-2 sm:text-xs"
      style={bgStyle}
    >
      <span className="line-clamp-2 leading-tight">{result.value}{arrow}</span>
    </div>
  )
}

export default function GameClient() {
  const [target, setTarget] = useState<Player | null>(null)
  const [guessResults, setGuessResults] = useState<CellResult[][]>([])
  const [guessedNames, setGuessedNames] = useState<string[]>([])
  const [emojiGrid, setEmojiGrid] = useState<string[][]>([])
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [query, setQuery] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [copied, setCopied] = useState(false)
  const [mounted, setMounted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Initialize
  useEffect(() => {
    setMounted(true)
    const todaysPlayer = getTodaysPlayer()
    setTarget(todaysPlayer)

    const saved = loadGameState()
    if (saved) {
      setGuessedNames(saved.guesses)
      setGameOver(saved.gameOver)
      setWon(saved.won)
      setEmojiGrid(saved.emojiGrid)

      // Rebuild guess results from saved names
      const results: CellResult[][] = []
      for (const name of saved.guesses) {
        const player = players.find((p) => p.name === name)
        if (player) {
          results.push(compareGuess(player, todaysPlayer))
        }
      }
      setGuessResults(results)
    }
  }, [])

  const filteredPlayers = query.trim().length > 0
    ? players
        .filter((p) =>
          p.name.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 8)
    : []

  const submitGuess = useCallback(
    (playerName: string) => {
      if (!target || gameOver) return

      const player = players.find((p) => p.name === playerName)
      if (!player) return
      if (guessedNames.includes(playerName)) return

      const result = compareGuess(player, target)
      const emojiRow = result.map((c) => {
        if (c.status === 'correct') return '🟩'
        if (c.status === 'close') return '🟨'
        return '🟥'
      })

      const newGuessedNames = [...guessedNames, playerName]
      const newGuessResults = [...guessResults, result]
      const newEmojiGrid = [...emojiGrid, emojiRow]

      const isWin = result.every((c) => c.status === 'correct')
      const isGameOver = isWin || newGuessedNames.length >= MAX_GUESSES

      setGuessedNames(newGuessedNames)
      setGuessResults(newGuessResults)
      setEmojiGrid(newEmojiGrid)
      setQuery('')
      setShowDropdown(false)
      setSelectedIndex(-1)

      if (isGameOver) {
        setGameOver(true)
        setWon(isWin)
      }

      saveGameState({
        guesses: newGuessedNames,
        gameOver: isGameOver,
        won: isWin,
        emojiGrid: newEmojiGrid,
      })
    },
    [target, gameOver, guessedNames, guessResults, emojiGrid],
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || filteredPlayers.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) =>
        prev < filteredPlayers.length - 1 ? prev + 1 : prev,
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0))
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      submitGuess(filteredPlayers[selectedIndex].name)
    }
  }

  const copyResult = async () => {
    const text = generateShareText(emojiGrid, won, guessedNames.length)
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const showHint = !gameOver && guessedNames.length >= 4 && target

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg" style={{ color: 'rgba(255,255,255,0.45)' }}>Loading...</div>
      </div>
    )
  }

  return (
    <div className="relative mx-auto flex min-h-screen max-w-2xl flex-col items-center px-3 py-4 sm:px-4 sm:py-6">
      <div className="gradient-sweep" aria-hidden="true" />

      {/* Header */}
      <header className="relative z-10 mb-8 w-full text-center pt-2">
        {/* Thin gradient bar at very top */}
        <div className="mx-auto mb-6 h-1 w-24 rounded-full" style={{ background: 'linear-gradient(90deg, #e8007d, #ff6a00)' }} />
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl" style={{ fontFamily: 'Barlow, sans-serif', letterSpacing: '-0.02em' }}>
          ELEVEN
        </h1>
        <p className="mt-2 text-sm font-medium tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Premier League · Daily Player Puzzle
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide" style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
          {guessedNames.length === 0 ? '8 GUESSES REMAINING' : `GUESS ${guessedNames.length} / ${MAX_GUESSES}`}
        </div>
      </header>

      {/* Search Input */}
      {!gameOver && (
        <div className="relative z-10 mb-6 w-full max-w-md">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShowDropdown(true)
              setSelectedIndex(-1)
            }}
            onFocus={() => setShowDropdown(true)}
            onKeyDown={handleKeyDown}
            placeholder="Type a player name..."
            className="w-full rounded-xl border px-4 py-3.5 text-sm font-medium text-white outline-none transition-all placeholder:text-white/30"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          />
          {showDropdown && filteredPlayers.length > 0 && (
            <div
              ref={dropdownRef}
              className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl shadow-lg"
              style={{ background: '#1a0a3e', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {filteredPlayers.map((player, i) => {
                const isGuessed = guessedNames.includes(player.name)
                return (
                  <button
                    key={player.id}
                    onClick={() => {
                      if (!isGuessed) submitGuess(player.name)
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${isGuessed ? 'line-through opacity-40' : ''}`}
                    style={i === selectedIndex ? { background: 'linear-gradient(90deg, rgba(232,0,125,0.2), rgba(255,106,0,0.15))' } : {}}
                    disabled={isGuessed}
                  >
                    <span className="font-medium text-white">{player.name}</span>
                    <span className="ml-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {player.club}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Hint */}
      {showHint && (
        <div className="relative z-10 mb-4 rounded-lg px-4 py-2 text-sm" style={{ background: 'rgba(255,165,0,0.08)', border: '1px solid rgba(255,165,0,0.2)', color: '#ffa500' }}>
          Hint: This player&apos;s first name starts with &quot;{target.name.split(' ')[0][0]}&quot;
        </div>
      )}

      {/* Guess Grid */}
      <div className="relative z-10 w-full">
        <div className="w-full">
          {/* Column Headers */}
          {guessResults.length > 0 && (
            <div className="mb-2 grid grid-cols-6 gap-1">
              {COLUMN_HEADERS_SHORT.map((h, i) => (
                <div
                  key={h}
                  className="text-[9px] font-bold tracking-widest uppercase text-center"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  <span className="sm:hidden">{COLUMN_HEADERS_SHORT[i]}</span>
                  <span className="hidden sm:inline">{COLUMN_HEADERS[i]}</span>
                </div>
              ))}
            </div>
          )}

          {/* Guess Rows */}
          <div className="flex flex-col gap-1.5">
            {guessResults.map((row, rowIndex) => (
              <div key={rowIndex}>
                <div className="mb-0.5 text-[10px] font-bold tracking-wide truncate uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {guessedNames[rowIndex]}
                </div>
                <div className="grid grid-cols-6 gap-1">
                  {row.map((cell, colIndex) => (
                    <div
                      key={colIndex}
                      className="cell-animate"
                      style={{ animationDelay: `${colIndex * 100}ms` }}
                    >
                      <StatusBadge result={cell} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Game Over Panel */}
      {gameOver && (
        <div
          className="relative z-10 mt-8 w-full max-w-md overflow-hidden rounded-2xl p-6 text-center"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
        >
          {/* Gradient accent at top of card */}
          <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl" style={{ background: 'linear-gradient(90deg, #e8007d, #ff6a00)' }} />

          {won ? (
            <>
              <div className="mb-3 text-4xl">🏆</div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white" style={{ fontFamily: 'Barlow, sans-serif' }}>
                GOT IT IN {guessedNames.length}!
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {target?.name} · {target?.club}
              </p>
            </>
          ) : (
            <>
              <div className="mb-3 text-4xl">😔</div>
              <h2 className="text-xl font-extrabold tracking-tight text-white" style={{ fontFamily: 'Barlow, sans-serif' }}>
                THE PLAYER WAS
              </h2>
              <p className="mt-1 text-2xl font-bold" style={{ background: 'linear-gradient(90deg, #e8007d, #ff6a00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {target?.name}
              </p>
              {target && (
                <p className="mt-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {target.club} · {target.nationality} · {target.position} · Age {target.age} · #{target.shirt} · {target.goals} goals
                </p>
              )}
            </>
          )}

          {/* Share block */}
          <div className="mt-4 rounded-xl p-3 text-left" style={{ background: 'rgba(0,0,0,0.3)' }}>
            <pre className="whitespace-pre-wrap text-xs leading-relaxed text-white/70">
              {generateShareText(emojiGrid, won, guessedNames.length)}
            </pre>
          </div>

          <button
            onClick={copyResult}
            className="mt-4 w-full rounded-xl py-3 text-sm font-bold tracking-wide text-white transition-opacity hover:opacity-90"
            style={{ background: 'linear-gradient(90deg, #e8007d, #ff6a00)' }}
          >
            {copied ? '✓ COPIED!' : 'SHARE RESULT'}
          </button>

          <p className="mt-4 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Come back tomorrow for a new player
          </p>
        </div>
      )}
    </div>
  )
}
