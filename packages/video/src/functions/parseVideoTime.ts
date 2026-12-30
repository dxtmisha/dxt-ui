import { isString } from '@dxtmisha/functional-basic'

/** Matches pure numeric seconds with optional trailing `s` / Совпадает с числовыми секундами */
const REGEXP_NUMERIC_SECONDS = /^(\d+(?:\.\d+)?)s?$/i

/** Matches compound duration like `1h2m3s` / Совпадает с составной длительностью вида `1h2m3s` */
const REGEXP_COMPOUND_TIME = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?$/i

/** Matches colon-separated timestamps like `01:30` or `01:02:03` / Совпадает с форматом `MM:SS` или `HH:MM:SS` */
const REGEXP_COLON_TIME = /^(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)$/

/**
 * Parses a video timestamp or offset into non-negative seconds.
 * Supports numeric values (`90`), strings (`'90'`, `'90s'`), compound formats (`'1h2m3s'`), and colon formats (`'01:30'`).
 *
 * Разбирает временную метку видео в неотрицательное число секунд.
 * Поддерживает числа (`90`), строки (`'90'`, `'90s'`), составные форматы (`'1h2m3s'`) и формат с двоеточием (`'01:30'`).
 * @param value raw time input / исходное значение времени
 * @returns non-negative seconds or undefined / неотрицательные секунды или undefined
 */
export function parseVideoTime(value?: string | number | null): number | undefined {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? value : undefined
  }

  if (!isString(value)) {
    return undefined
  }

  const trimmed = value.trim()

  if (trimmed.length === 0) {
    return undefined
  }

  const numericMatch = REGEXP_NUMERIC_SECONDS.exec(trimmed)

  if (numericMatch) {
    const seconds = Number(numericMatch[1])
    return Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined
  }

  const compoundMatch = REGEXP_COMPOUND_TIME.exec(trimmed)

  if (compoundMatch && (compoundMatch[1] || compoundMatch[2] || compoundMatch[3])) {
    const hours = Number(compoundMatch[1] ?? 0)
    const minutes = Number(compoundMatch[2] ?? 0)
    const seconds = Number(compoundMatch[3] ?? 0)
    const total = hours * 3600 + minutes * 60 + seconds
    return Number.isFinite(total) && total >= 0 ? total : undefined
  }

  const colonMatch = REGEXP_COLON_TIME.exec(trimmed)

  if (colonMatch) {
    const hours = Number(colonMatch[1] ?? 0)
    const minutes = Number(colonMatch[2])
    const seconds = Number(colonMatch[3])
    const total = hours * 3600 + minutes * 60 + seconds
    return Number.isFinite(total) && total >= 0 ? total : undefined
  }

  return undefined
}
