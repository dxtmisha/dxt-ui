/** Regex matching RFC 2397 base64 data URLs with optional media-type parameters / Регулярное выражение для base64 data URL по RFC 2397 с опциональными параметрами MIME-типа */
const AI_DATA_URL_REGEX = /^data:([^;,]*)(?:;[^;,]*)*;base64,(.+)$/is

/**
 * Parsed base64 data URL components /
 * Разобранные компоненты base64 data URL
 */
export type AiParsedDataUrl = {
  /** Extracted MIME type if present and non-empty / Извлечённый MIME-тип, если указан и не пуст */
  mime?: string

  /** Raw base64 payload without data URL prefix / Сырые данные base64 без префикса data URL */
  base64: string
}

/**
 * Parses a base64 data URL (`data:<mime>[;<param>...];base64,<payload>`) into its MIME type and raw base64 payload.
 * Trims surrounding whitespace and returns `undefined` when the input is not a valid non-empty base64 data URL.
 *
 * Разбирает base64 data URL (`data:<mime>[;<param>...];base64,<payload>`) на MIME-тип и сырые данные base64.
 * Обрезает крайние пробелы и возвращает `undefined`, если строка не является валидным непустым base64 data URL.
 * @param value candidate data URL string / проверяемая строка data URL
 * @returns parsed MIME type and base64 payload or undefined / разобранные MIME-тип и base64 или undefined
 */
export function parseAiDataUrl(value: string): AiParsedDataUrl | undefined {
  const trimmedValue = value.trim()

  if (trimmedValue.length === 0) {
    return undefined
  }

  const match = AI_DATA_URL_REGEX.exec(trimmedValue)

  if (!match) {
    return undefined
  }

  const base64 = match[2]?.trim()

  if (!base64) {
    return undefined
  }

  const mime = match[1]?.trim()

  return {
    ...(mime ? { mime } : {}),
    base64
  }
}
