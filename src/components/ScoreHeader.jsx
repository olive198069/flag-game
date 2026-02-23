import { TOTAL_QUESTIONS } from '../constants/gameConfig'

export default function ScoreHeader({ currentIndex, score, streak, lastBonus }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100">
      {/* 題號 */}
      <div className="text-sm">
        <span className="font-bold text-indigo-600 text-lg">{currentIndex + 1}</span>
        <span className="text-gray-400"> / {TOTAL_QUESTIONS}</span>
      </div>

      {/* 連勝 */}
      <div className="flex items-center gap-1">
        {streak >= 2 && (
          <span className="flex items-center gap-0.5 bg-orange-100 text-orange-600 text-xs font-bold px-2 py-1 rounded-full">
            🔥 ×{streak}
          </span>
        )}
        {lastBonus > 0 && (
          <span className="text-xs text-orange-500 font-bold animate-bounce">
            +{lastBonus}
          </span>
        )}
      </div>

      {/* 分數 */}
      <div className="text-sm">
        <span className="text-gray-500">分數 </span>
        <span className="font-bold text-gray-800 text-lg">{score}</span>
      </div>
    </div>
  )
}
