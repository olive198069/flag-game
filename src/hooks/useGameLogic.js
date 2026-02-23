import { useState, useRef, useCallback } from 'react'
import { buildQuestionSet, getComboBonus } from '../utils/gameHelpers'
import { saveScore } from '../utils/leaderboard'
import { TOTAL_QUESTIONS, DIFFICULTY, NEXT_QUESTION_DELAY } from '../constants/gameConfig'

export function useGameLogic(countries) {
  const [phase, setPhase] = useState('start')
  // phase: 'start' | 'playing' | 'answered' | 'result'

  const [settings, setSettings] = useState({
    difficulty: 'normal',
    region: '全部',
    playerName: '',
  })

  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [lastBonus, setLastBonus] = useState(0)
  const [selectedCca2, setSelectedCca2] = useState(null)

  const nextTimerRef = useRef(null)

  const currentQuestion = questions[currentIndex] ?? null
  const diffConfig = DIFFICULTY[settings.difficulty]

  function startGame(newSettings) {
    // 清除任何待執行的計時器
    if (nextTimerRef.current) clearTimeout(nextTimerRef.current)

    const diff = DIFFICULTY[newSettings.difficulty]

    // 依地區篩選
    let pool = countries
    if (newSettings.region !== '全部') {
      pool = countries.filter(c => c.region === newSettings.region)
    }

    // 依人口排序取前 N 個（讓 Easy 模式集中在知名國家）
    if (diff.poolSize < pool.length) {
      pool = [...pool]
        .sort((a, b) => (b.population ?? 0) - (a.population ?? 0))
        .slice(0, diff.poolSize)
    }

    // 防呆：國家數不足
    if (pool.length < diff.optionCount) {
      alert(`此地區只有 ${pool.length} 個國家，不足以產生 ${diff.optionCount} 個選項。`)
      return
    }

    const qs = buildQuestionSet(pool, TOTAL_QUESTIONS, diff.optionCount)
    setSettings(newSettings)
    setQuestions(qs)
    setCurrentIndex(0)
    setScore(0)
    setStreak(0)
    setMaxStreak(0)
    setLastBonus(0)
    setSelectedCca2(null)
    setPhase('playing')
  }

  // 將作答結果寫入題目陣列（供結果頁回顧使用）
  function recordAnswer(index, cca2) {
    setQuestions(prev => prev.map((q, i) =>
      i === index ? { ...q, selectedCca2: cca2, answered: true } : q
    ))
  }

  const handleAnswer = useCallback((cca2) => {
    if (phase !== 'playing') return
    const correct = currentQuestion.correct.cca2
    const isCorrect = cca2 === correct

    setSelectedCca2(cca2)
    setPhase('answered')
    recordAnswer(currentIndex, cca2)

    if (isCorrect) {
      const newStreak = streak + 1
      const bonus = getComboBonus(newStreak)
      setScore(s => s + 1 + bonus)
      setStreak(newStreak)
      setMaxStreak(m => Math.max(m, newStreak))
      setLastBonus(bonus)
    } else {
      setStreak(0)
      setLastBonus(0)
    }

    nextTimerRef.current = setTimeout(() => {
      advanceQuestion(currentIndex)
    }, NEXT_QUESTION_DELAY)
  }, [phase, currentQuestion, streak, currentIndex])

  const handleTimeout = useCallback(() => {
    if (phase !== 'playing') return
    setSelectedCca2(null)
    setPhase('answered')
    setStreak(0)
    setLastBonus(0)
    recordAnswer(currentIndex, null)

    nextTimerRef.current = setTimeout(() => {
      advanceQuestion(currentIndex)
    }, NEXT_QUESTION_DELAY)
  }, [phase, currentIndex])

  function advanceQuestion(index) {
    const nextIndex = index + 1
    if (nextIndex >= TOTAL_QUESTIONS) {
      setPhase('result')
    } else {
      setCurrentIndex(nextIndex)
      setSelectedCca2(null)
      setPhase('playing')
    }
  }

  // 遊戲結束時儲存分數（在 ResultScreen 掛載時呼叫）
  function persistScore(finalScore, finalMaxStreak, finalSettings) {
    saveScore({
      name: finalSettings.playerName || '匿名玩家',
      score: finalScore,
      difficulty: finalSettings.difficulty,
      region: finalSettings.region,
      maxStreak: finalMaxStreak,
      date: new Date().toLocaleDateString('zh-TW'),
    })
  }

  function restartGame() {
    if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
    setPhase('start')
    setQuestions([])
    setCurrentIndex(0)
    setScore(0)
    setStreak(0)
    setMaxStreak(0)
    setLastBonus(0)
    setSelectedCca2(null)
  }

  return {
    phase,
    settings,
    questions,
    currentIndex,
    currentQuestion,
    score,
    streak,
    maxStreak,
    lastBonus,
    selectedCca2,
    diffConfig,
    startGame,
    handleAnswer,
    handleTimeout,
    persistScore,
    restartGame,
  }
}
