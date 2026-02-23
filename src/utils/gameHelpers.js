// Fisher-Yates shuffle — O(n)，無偏隨機
export function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

// 建立單一題目
export function buildQuestion(correctCountry, allCountries, optionCount) {
  const distractors = shuffle(
    allCountries.filter(c => c.cca2 !== correctCountry.cca2)
  ).slice(0, optionCount - 1)

  const options = shuffle([correctCountry, ...distractors])
  return {
    correct: correctCountry,
    options,
  }
}

// 從題庫中選出 N 題
export function buildQuestionSet(pool, totalQuestions, optionCount) {
  const selected = shuffle(pool).slice(0, totalQuestions)
  return selected.map(country => buildQuestion(country, pool, optionCount))
}

// 計算連勝加分
export function getComboBonus(streak) {
  if (streak >= 3) return 2
  if (streak >= 2) return 1
  return 0
}
