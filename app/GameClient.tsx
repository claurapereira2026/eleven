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
const COLUMN_HEADERS_SHORT = ['Club', 'Nat.', 'Pos.', 'Age', '#', '⚽']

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
  const bg =
    result.status === 'correct'
      ? 'bg-green'
      : result.status === 'close'
        ? 'bg-yellow'
        : 'bg-red'

  const arrow =
    result.direction === 'up' ? ' ↑' : result.direction === 'down' ? ' ↓' : ''

  return (
    <div
      className={`${bg} flex h-full min-h-[40px] items-center justify-center rounded-md px-0.5 py-1 text-center text-[10px] font-medium text-white sm:min-h-[44px] sm:px-1 sm:py-2 sm:text-xs`}
    >
      <span className="line-clamp-2 leading-tight">
        {result.value}
        {arrow}
      </span>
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
        <div className="text-muted text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center px-3 py-4 sm:px-4 sm:py-6">
      {/* Header */}
      <header className="mb-6 text-center">
        <h1
          className="text-4xl font-bold tracking-tight text-white"
          style={{ textShadow: '0 0 20px rgba(56, 161, 105, 0.4)' }}
        >
          ⚽ Eleven
        </h1>
        <p className="text-muted mt-1 text-sm">
          Guess today&apos;s Premier League player
        </p>
        <p className="text-muted mt-1 text-xs">
          Guess {guessedNames.length}/{MAX_GUESSES}
        </p>
      </header>

      {/* Search Input */}
      {!gameOver && (
        <div className="relative mb-6 w-full max-w-md">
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
            className="bg-surface border-border text-foreground placeholder:text-muted w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-green"
          />
          {showDropdown && filteredPlayers.length > 0 && (
            <div
              ref={dropdownRef}
              className="bg-surface border-border absolute z-10 mt-1 w-full overflow-hidden rounded-lg border shadow-lg"
            >
              {filteredPlayers.map((player, i) => {
                const isGuessed = guessedNames.includes(player.name)
                return (
                  <button
                    key={player.id}
                    onClick={() => {
                      if (!isGuessed) submitGuess(player.name)
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                      i === selectedIndex
                        ? 'bg-border text-white'
                        : 'text-foreground hover:bg-border/50'
                    } ${isGuessed ? 'line-through opacity-40' : ''}`}
                    disabled={isGuessed}
                  >
                    <span className="font-medium">{player.name}</span>
                    <span className="text-muted ml-2 text-xs">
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
        <div className="mb-4 rounded-lg border border-yellow/30 bg-yellow/10 px-4 py-2 text-sm text-yellow">
          Hint: This player&apos;s first name starts with &quot;{target.name.split(' ')[0][0]}&quot;
        </div>
      )}

      {/* Guess Grid */}
      <div className="w-full">
        <div className="w-full">
          {/* Column Headers */}
          {guessResults.length > 0 && (
            <div className="mb-2 grid grid-cols-6 gap-1">
              {COLUMN_HEADERS_SHORT.map((h, i) => (
                <div
                  key={h}
                  className="text-muted text-center text-[9px] font-semibold uppercase tracking-wider sm:text-[10px]"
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
                <div className="text-muted mb-0.5 text-[10px] font-medium truncate">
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
        <div className="bg-surface border-border confetti-animate mt-8 w-full max-w-md rounded-xl border p-6 text-center">
          {won ? (
            <>
              <div className="mb-2 text-3xl">⚽</div>
              <h2 className="text-xl font-bold text-white">
                Got it in {guessedNames.length}!
              </h2>
              <p className="text-muted mt-1 text-sm">
                {target?.name} — {target?.club}
              </p>
            </>
          ) : (
            <>
              <div className="mb-2 text-3xl">😔</div>
              <h2 className="text-xl font-bold text-white">
                The player was {target?.name}
              </h2>
              {target && (
                <div className="text-muted mt-2 text-sm">
                  {target.club} · {target.nationality} · {target.position} · Age{' '}
                  {target.age} · #{target.shirt} · {target.goals} goals
                </div>
              )}
            </>
          )}

          {/* Share block */}
          <div className="bg-background mt-4 rounded-lg p-3 text-left">
            <pre className="text-xs leading-relaxed whitespace-pre-wrap">
              {generateShareText(emojiGrid, won, guessedNames.length)}
            </pre>
          </div>

          <button
            onClick={copyResult}
            className="mt-4 rounded-lg bg-green px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {copied ? 'Copied!' : 'Copy result'}
          </button>

          <p className="text-muted mt-4 text-sm">Come back tomorrow ⏰</p>
        </div>
      )}
    </div>
  )
}
