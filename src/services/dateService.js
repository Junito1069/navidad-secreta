export const TIME_ZONE = 'America/Santo_Domingo'
export const FIRST_CHAPTER_DATE = '2026-12-01'

const partsInZone = (date, timeZone) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const get = (type) => parts.find((part) => part.type === type)?.value
  return { year: Number(get('year')), month: Number(get('month')), day: Number(get('day')) }
}

export function getChapterUnlockDate(id) {
  return new Date(`${FIRST_CHAPTER_DATE.slice(0, 7)}-${String(id).padStart(2, '0')}T00:00:00-04:00`)
}

export function getUnlockedChapterCount(now = new Date()) {
  const current = partsInZone(now, TIME_ZONE)
  if (current.year < 2026 || (current.year === 2026 && current.month < 12)) return 0
  if (current.year > 2026 || current.month > 12) return 18
  return Math.min(18, Math.max(0, current.day))
}

export function getCountdown(now = new Date()) {
  const target = new Date('2026-12-01T00:00:00-04:00')
  const difference = Math.max(0, target.getTime() - now.getTime())
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}
