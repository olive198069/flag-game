import { useState } from 'react'
import { DIFFICULTY, REGIONS, REGION_LABELS } from '../constants/gameConfig'
import LeaderboardTable from './LeaderboardTable'

export default function StartScreen({ onStart, loading, error, onRetry }) {
  const [difficulty, setDifficulty] = useState('normal')
  const [region, setRegion] = useState('全部')
  const [playerName, setPlayerName] = useState('')
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  function handleStart() {
    onStart({ difficulty, region, playerName: playerName.trim() })
  }

  if (showLeaderboard) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">排行榜</h2>
            <button
              onClick={() => setShowLeaderboard(false)}
              className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              ← 返回
            </button>
          </div>
          <LeaderboardTable />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        {/* 標題 */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🏳️</div>
          <h1 className="text-3xl font-bold text-gray-800">猜國旗遊戲</h1>
          <p className="text-gray-500 mt-2 text-sm">測試你的地理知識！</p>
        </div>

        {/* 錯誤提示 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700 text-sm">載入國家資料失敗：{error}</p>
            <button
              onClick={onRetry}
              className="mt-2 text-red-600 underline text-sm hover:text-red-800"
            >
              重新嘗試
            </button>
          </div>
        )}

        {/* 難度選擇 */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">難度</label>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(DIFFICULTY).map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => setDifficulty(key)}
                className={`py-2 rounded-lg text-sm font-medium transition-all ${
                  difficulty === key
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cfg.label}
                <div className="text-xs opacity-75 mt-0.5">
                  {cfg.timeLimit}秒 / {cfg.optionCount}選
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 地區選擇 */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">地區</label>
          <div className="grid grid-cols-3 gap-2">
            {REGIONS.map(r => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`py-2 px-2 rounded-lg text-xs font-medium transition-all ${
                  region === r
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {REGION_LABELS[r]}
              </button>
            ))}
          </div>
        </div>

        {/* 玩家名稱 */}
        <div className="mb-7">
          <label className="block text-sm font-semibold text-gray-700 mb-2">你的名字（可選）</label>
          <input
            type="text"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            placeholder="匿名玩家"
            maxLength={20}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* 開始按鈕 */}
        <button
          onClick={handleStart}
          disabled={loading || !!error}
          className={`w-full py-3.5 rounded-xl font-bold text-lg transition-all ${
            loading || error
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-lg'
          }`}
        >
          {loading ? '載入資料中…' : '開始遊戲'}
        </button>

        {/* 排行榜 */}
        <button
          onClick={() => setShowLeaderboard(true)}
          className="w-full mt-3 py-2.5 rounded-xl font-medium text-sm text-indigo-600 hover:bg-indigo-50 transition-all"
        >
          查看排行榜 🏆
        </button>
      </div>
    </div>
  )
}
