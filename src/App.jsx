import { useCountries } from './hooks/useCountries'
import { useGameLogic } from './hooks/useGameLogic'
import StartScreen from './components/StartScreen'
import GameScreen from './components/GameScreen'
import ResultScreen from './components/ResultScreen'

export default function App() {
  const { countries, loading, error, retry } = useCountries()
  const {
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
  } = useGameLogic(countries)

  if (phase === 'start') {
    return (
      <StartScreen
        onStart={startGame}
        loading={loading}
        error={error}
        onRetry={retry}
      />
    )
  }

  if (phase === 'playing' || phase === 'answered') {
    return (
      <GameScreen
        question={currentQuestion}
        currentIndex={currentIndex}
        score={score}
        streak={streak}
        lastBonus={lastBonus}
        selectedCca2={selectedCca2}
        phase={phase}
        timeLimit={diffConfig.timeLimit}
        onAnswer={handleAnswer}
        onTimeout={handleTimeout}
      />
    )
  }

  if (phase === 'result') {
    return (
      <ResultScreen
        score={score}
        questions={questions}
        settings={settings}
        maxStreak={maxStreak}
        persistScore={persistScore}
        onRestart={restartGame}
      />
    )
  }

  return null
}
