const KEY = 'flaggame_leaderboard'
const MAX_ENTRIES = 10

export function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function saveScore(entry) {
  const board = getLeaderboard()
  board.push(entry)
  board.sort((a, b) => b.score - a.score)
  const trimmed = board.slice(0, MAX_ENTRIES)
  localStorage.setItem(KEY, JSON.stringify(trimmed))
  return trimmed
}

export function clearLeaderboard() {
  localStorage.removeItem(KEY)
}
