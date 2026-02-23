import { useEffect } from 'react'
import FlagImage from './FlagImage'
import ChoiceButtons from './ChoiceButtons'
import TimerBar from './TimerBar'
import ScoreHeader from './ScoreHeader'
import { useTimer } from '../hooks/useTimer'

export default function GameScreen({
  question,
  currentIndex,
  score,
  streak,
  lastBonus,
  selectedCca2,
  phase,
  timeLimit,
  onAnswer,
  onTimeout,
}) {
  const isAnswered = phase === 'answered'

  const { timeLeft, reset } = useTimer(timeLimit, onTimeout, phase === 'playing')

  // 每次換題時重置計時器
  useEffect(() => {
    reset(timeLimit)
  }, [currentIndex, timeLimit])

  if (!question) return null

  const { correct, options } = question

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md flex flex-col gap-5">
        {/* 題號 / 分數 / 連勝 */}
        <ScoreHeader
          currentIndex={currentIndex}
          score={score}
          streak={streak}
          lastBonus={isAnswered ? lastBonus : 0}
        />

        {/* 計時器 */}
        <TimerBar timeLeft={timeLeft} timeLimit={timeLimit} />

        {/* 國旗圖片 */}
        <FlagImage
          key={correct.cca2}
          flagSvg={correct.flags.svg}
          flagPng={correct.flags.png}
          countryName={correct.chineseName}
        />

        {/* 問題提示 */}
        <p className="text-center text-gray-600 text-sm font-medium">
          這是哪個國家的國旗？
        </p>

        {/* 選項按鈕 */}
        <ChoiceButtons
          options={options}
          selectedCca2={selectedCca2}
          correctCca2={correct.cca2}
          onAnswer={onAnswer}
          disabled={isAnswered}
        />

        {/* 答題後的回饋訊息 */}
        {isAnswered && (
          <div className={`text-center text-sm font-semibold py-2 rounded-lg ${
            selectedCca2 === correct.cca2
              ? 'bg-green-50 text-green-700'
              : selectedCca2 === null
              ? 'bg-orange-50 text-orange-700'
              : 'bg-red-50 text-red-700'
          }`}>
            {selectedCca2 === correct.cca2
              ? `✓ 答對了！是${correct.chineseName}${lastBonus > 0 ? `（連勝加分 +${lastBonus}）` : ''}`
              : selectedCca2 === null
              ? `時間到！正確答案是${correct.chineseName}`
              : `✗ 答錯了！正確答案是${correct.chineseName}`}
          </div>
        )}
      </div>
    </div>
  )
}
