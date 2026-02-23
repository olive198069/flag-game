import { useState } from 'react'
import { getLeaderboard, clearLeaderboard } from '../utils/leaderboard'
import { DIFFICULTY, REGION_LABELS } from '../constants/gameConfig'

export default function LeaderboardTable() {
  const [board, setBoard] = useState(() => getLeaderboard())

  function handleClear() {
    if (confirm('確定要清除所有排行榜記錄嗎？')) {
      clearLeaderboard()
      setBoard([])
    }
  }

  if (board.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400">
        <div className="text-4xl mb-2">🏆</div>
        <p className="text-sm">尚無記錄，完成一局遊戲後會自動儲存！</p>
      </div>
    )
  }

  return (
    <div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {board.map((entry, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100"
          >
            {/* 排名 */}
            <div className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-bold flex-shrink-0 ${
              i === 0 ? 'bg-yellow-400 text-white' :
              i === 1 ? 'bg-gray-400 text-white' :
              i === 2 ? 'bg-amber-600 text-white' :
              'bg-gray-200 text-gray-600'
            }`}>
              {i + 1}
            </div>

            {/* 名字 + 資訊 */}
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-800 text-sm truncate">{entry.name}</div>
              <div className="text-xs text-gray-400">
                {DIFFICULTY[entry.difficulty]?.label ?? entry.difficulty} ·{' '}
                {REGION_LABELS[entry.region] ?? entry.region} ·{' '}
                {entry.date}
              </div>
            </div>

            {/* 分數 */}
            <div className="text-right flex-shrink-0">
              <div className="font-bold text-indigo-600 text-lg leading-none">{entry.score}</div>
              {entry.maxStreak >= 2 && (
                <div className="text-xs text-orange-500">🔥×{entry.maxStreak}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleClear}
        className="mt-4 w-full py-2 text-xs text-gray-400 hover:text-red-500 transition-colors"
      >
        清除排行榜
      </button>
    </div>
  )
}
