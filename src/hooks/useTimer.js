import { useState, useEffect, useRef, useCallback } from 'react'

export function useTimer(timeLimit, onExpire, active) {
  const [timeLeft, setTimeLeft] = useState(timeLimit)
  const intervalRef = useRef(null)
  const onExpireRef = useRef(onExpire)

  // 保持 onExpire 的最新引用，避免 stale closure
  useEffect(() => {
    onExpireRef.current = onExpire
  }, [onExpire])

  // 重置計時器
  const reset = useCallback((seconds) => {
    clearInterval(intervalRef.current)
    setTimeLeft(seconds ?? timeLimit)
  }, [timeLimit])

  useEffect(() => {
    if (!active) {
      clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          onExpireRef.current()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [active])

  return { timeLeft, reset }
}
