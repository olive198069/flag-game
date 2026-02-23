export default function ChoiceButtons({ options, selectedCca2, correctCca2, onAnswer, disabled }) {
  function getButtonStyle(option) {
    const base = 'w-full py-3 px-3 rounded-xl text-sm font-medium transition-all duration-200 border-2 min-h-[3rem] whitespace-normal text-center'

    if (!selectedCca2) {
      // 未作答
      return `${base} bg-white border-gray-200 text-gray-700 hover:border-indigo-400 hover:bg-indigo-50 active:scale-95`
    }
    if (option.cca2 === correctCca2) {
      // 正確答案：標綠
      return `${base} bg-green-500 border-green-500 text-white`
    }
    if (option.cca2 === selectedCca2) {
      // 玩家點錯的選項：標紅
      return `${base} bg-red-500 border-red-500 text-white`
    }
    // 其他未選到的錯誤選項：淡化
    return `${base} bg-gray-100 border-gray-100 text-gray-400`
  }

  const colClass = options.length === 6 ? 'grid-cols-2' : 'grid-cols-2'

  return (
    <div className={`grid ${colClass} gap-3`}>
      {options.map(option => (
        <button
          key={option.cca2}
          onClick={() => !disabled && onAnswer(option.cca2)}
          disabled={disabled}
          className={getButtonStyle(option)}
        >
          {option.chineseName}
        </button>
      ))}
    </div>
  )
}
