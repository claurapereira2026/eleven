import { players, Player } from './players'

const nationalityToContinent: Record<string, Player['continent']> = {
  English: 'Europe',
  German: 'Europe',
  Norwegian: 'Europe',
  Spanish: 'Europe',
  Scottish: 'Europe',
  Belgian: 'Europe',
  Hungarian: 'Europe',
  Danish: 'Europe',
  Irish: 'Europe',
  Dutch: 'Europe',
  French: 'Europe',
  Portuguese: 'Europe',
  Ukrainian: 'Europe',
  Italian: 'Europe',
  Polish: 'Europe',
  Swedish: 'Europe',
  Kosovar: 'Europe',
  Brazilian: 'South America',
  Argentinian: 'South America',
  Ecuadorian: 'South America',
  Colombian: 'South America',
  Uruguayan: 'South America',
  Ghanaian: 'Africa',
  Cameroonian: 'Africa',
  Senegalese: 'Africa',
  Egyptian: 'Africa',
  Nigerian: 'Africa',
  Moroccan: 'Africa',
  Congolese: 'Africa',
  Gabonese: 'Africa',
  Jamaican: 'North America',
  American: 'North America',
  Mexican: 'North America',
  Japanese: 'Asia',
  'South Korean': 'Asia',
}

export function getContinentForNationality(nationality: string): Player['continent'] {
  return nationalityToContinent[nationality] || 'Europe'
}

export function getDateString(): string {
  const date = new Date()
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

export function getDisplayDate(): string {
  return new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function getTodaysPlayer(): Player {
  const dateStr = getDateString()
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash) + dateStr.charCodeAt(i)
    hash |= 0
  }
  return players[Math.abs(hash) % players.length]
}

export type CellResult = {
  value: string
  status: 'correct' | 'wrong' | 'close'
  direction?: 'up' | 'down'
}

export function compareGuess(guess: Player, target: Player): CellResult[] {
  const clubResult: CellResult = {
    value: guess.club,
    status: guess.club === target.club ? 'correct' : 'wrong',
  }

  const guessContinent = getContinentForNationality(guess.nationality)
  const targetContinent = getContinentForNationality(target.nationality)
  let natStatus: CellResult['status'] = 'wrong'
  if (guess.nationality === target.nationality) natStatus = 'correct'
  else if (guessContinent === targetContinent) natStatus = 'close'

  const natResult: CellResult = {
    value: guess.nationality,
    status: natStatus,
  }

  const posResult: CellResult = {
    value: guess.position,
    status: guess.position === target.position ? 'correct' : 'wrong',
  }

  const ageResult: CellResult = {
    value: String(guess.age),
    status: guess.age === target.age ? 'correct' : 'wrong',
    direction: guess.age === target.age ? undefined : target.age > guess.age ? 'up' : 'down',
  }

  const shirtResult: CellResult = {
    value: String(guess.shirt),
    status: guess.shirt === target.shirt ? 'correct' : 'wrong',
    direction: guess.shirt === target.shirt ? undefined : target.shirt > guess.shirt ? 'up' : 'down',
  }

  const goalsResult: CellResult = {
    value: String(guess.goals),
    status: guess.goals === target.goals ? 'correct' : 'wrong',
    direction: guess.goals === target.goals ? undefined : target.goals > guess.goals ? 'up' : 'down',
  }

  return [clubResult, natResult, posResult, ageResult, shirtResult, goalsResult]
}

export function generateEmojiRow(cells: CellResult[]): string {
  return cells
    .map((c) => {
      if (c.status === 'correct') return '🟩'
      if (c.status === 'close') return '🟨'
      return '🟥'
    })
    .join('')
}

export function generateShareText(
  emojiGrid: string[][],
  won: boolean,
  guessCount: number,
): string {
  const date = getDisplayDate()
  const result = won ? `${guessCount}/8` : 'X/8'
  const rows = emojiGrid.map((row) => row.join('')).join('\n')
  return `Eleven ⚽ — ${date}\nGuess ${result}\n${rows}\neleven.vercel.app`
}
