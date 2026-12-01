import { useEffect, useState } from 'react'
import { getCountdown, getUnlockedChapterCount } from '../services/dateService'

export function useChristmasDate() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return { now, unlockedCount: getUnlockedChapterCount(now), countdown: getCountdown(now) }
}
