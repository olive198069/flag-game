export default function TimerBar({ timeLeft, timeLimit }) {
  const percentage = Math.max(0, (timeLeft / timeLimit) * 100)

  let colorClass = 'bg-green-500'
  if (percentage <= 20) colorClass = 'bg-red-500'
  else if (percentage <= 50) colorClass = 'bg-yellow-400'

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-500 font-medium">剩餘時間</span>
        <span className={`text-sm font-bold ${percentage <= 20 ? 'text-red-600' : 'text-gray-700'}`}>
          {timeLeft}s
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${colorClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
