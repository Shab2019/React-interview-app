import { useEffect, useState } from 'react'

export default function useQuestionTimer({ startedAt, durationSeconds, onExpire }) {
  const [remaining, setRemaining] = useState(() => {
    if (!startedAt) return durationSeconds
    const elapsed = Math.floor((Date.now() - startedAt) / 1000)
    return Math.max(0, durationSeconds - elapsed)
  })

  useEffect(() => {
    if (remaining <= 0) { onExpire && onExpire(); return }
    const id = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) { clearInterval(id); onExpire && onExpire(); return 0 }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return remaining
}