import { useEffect, useRef } from 'react'
import { TOTAL_QUESTIONS, DIFFICULTY, REGION_LABELS } from '../constants/gameConfig'
import LeaderboardTable from './LeaderboardTable'

export default function ResultScreen({
  score,
  questions,
  settings,
  maxStreak,
  persistScore,
  onRestart,
}) {
  const savedRef = useRef(false)

  // 只在掛載時儲存一次分數
  useEffect(() => {
    if (!savedRef.current) {
      savedRef.current = true
      persistScore(score, maxStreak, settings)
    }
  }, [])

  const percentage = Math.round((score / TOTAL_QUESTIONS) * 100)

  let resultEmoji = '😢'
  let resultText = '繼續加油！'
  if (percentage >= 90) { resultEmoji = '🏆'; resultText = '太厲害了！' }
  else if (percentage >= 70) { resultEmoji = '🎉'; resultText = '表現不錯！' }
  else if (percentage >= 50) { resultEmoji = '👍'; resultText = '還不壞嘛！' }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        {/* 結果標題 */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">{resultEmoji}</div>
          <h2 className="text-2xl font-bold text-gray-800">{resultText}</h2>
          <div className="mt-3 text-5xl font-black text-indigo-600">
            {score}
            <span className="text-2xl text-gray-400 font-normal"> / {TOTAL_QUESTIONS}</span>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-sm text-gray-500">
            <span>{DIFFICULTY[settings.difficulty]?.label}</span>
            <span>·</span>
            <span>{REGION_LABELS[settings.region] ?? settings.region}</span>
            {maxStreak >= 2 && (
              <>
                <span>·</span>
                <span className="text-orange-500">🔥 最高連勝 ×{maxStreak}</span>
              </>
            )}
          </div>
        </div>

        {/* 本局回顧 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">本局回顧</h3>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {questions.map((q, i) => {
              const wasCorrect = q.selectedCca2 === q.correct.cca2
              const wasTimeout = q.selectedCca2 === null && q.answered
              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                    wasCorrect ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <span>{wasCorrect ? '✓' : '✗'}</span>
                  <span className="flex-1 text-gray-700">{q.correct.chineseName}</span>
                  {!wasCorrect && q.selectedCca2 && (
                    <span className="text-xs text-gray-400">
                      你選：
                      {q.options.find(o => o.cca2 === q.selectedCca2)?.chineseName}
                    </span>
                  )}
                  {q.selectedCca2 === null && (
                    <span className="text-xs text-orange-400">時間到</span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* 排行榜 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">排行榜</h3>
          <LeaderboardTable key={score} />
        </div>

        {/* 按鈕 */}
        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-95 transition-all"
          >
            再玩一次
          </button>
          <button
            onClick={onRestart}
            className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 active:scale-95 transition-all"
          >
            更改設定
          </button>
        </div>
      </div>
    </div>
  )
}
