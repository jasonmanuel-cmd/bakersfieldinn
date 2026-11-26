// Reference today as 2026-11-25 (local date)
export function getDefaultDates() {
  const checkIn = new Date(2026, 10, 25) // Nov 25, 2026
  const checkOut = new Date(2026, 10, 27) // Nov 27, 2026
  return { checkIn, checkOut }
}

export function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function addDays(d, days) {
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + days)
  return next
}

export function diffNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 1
  const ms = startOfDay(checkOut).getTime() - startOfDay(checkIn).getTime()
  return Math.max(1, Math.round(ms / (1000 * 60 * 60 * 24)))
}

export function isSameDay(a, b) {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isBetween(date, start, end) {
  if (!date || !start || !end) return false
  const t = startOfDay(date).getTime()
  return t > startOfDay(start).getTime() && t < startOfDay(end).getTime()
}

export function formatShortDate(d) {
  if (!d) return 'Select date'
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function formatFullDate(d) {
  if (!d) return ''
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function getMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(year, month, day))
  }
  return cells
}
