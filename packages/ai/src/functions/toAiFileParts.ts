import { ErrorCenter, forEach } from '@dxtmisha/functional-basic'
import type { FilePart } from 'ai'
import type { AiFileItem } from '../types/aiTypes'

/** Regex matching base64 data URLs / Регулярное выражение для base64 data URL */
const DATA_URL_REGEX = /^data:([^;,]*);base64,(.+)$/is

/**
 * Safely parses a file URL string into a `URL` instance, reporting malformed URLs via `ErrorCenter`.
 *
 * Безопасно парсит строку URL файла в экземпляр `URL`, регистрируя некорректные URL через `ErrorCenter`.
 * @param url raw URL string / исходная строка URL
 * @returns parsed `URL` instance or undefined / экземпляр `URL` или undefined
 */
function parseFileUrl(url: string): URL | undefined {
  const trimmedUrl = url.trim()

  if (trimmedUrl.length === 0) {
    return undefined
  }

  try {
    return new URL(trimmedUrl)
  } catch (error) {
    ErrorCenter.on({
      group: 'ai-files',
      code: 'invalidUrl',
      message: `Invalid file URL: "${trimmedUrl}"`,
      details: error
    })

    return undefined
  }
}

/**
 * Converts a list of `AiFileItem` entries into Vercel AI SDK `FilePart[]` blocks.
 *
 * Преобразует список элементов `AiFileItem` в блоки `FilePart[]` Vercel AI SDK.
 * @param items file or image items / элементы файлов или изображений
 * @returns array of file parts / массив частей файлов
 */
export function toAiFileParts(items: readonly AiFileItem[]): FilePart[] {
  if (items.length === 0) {
    return []
  }

  return forEach(items as AiFileItem[], (file): FilePart | undefined => {
    const filename = file.filename ? { filename: file.filename } : {}

    if (file.url) {
      const parsedUrl = parseFileUrl(file.url)

      if (parsedUrl) {
        return {
          type: 'file',
          mediaType: file.mime,
          data: parsedUrl,
          ...filename
        }
      }
    }

    if (file.base64 !== undefined) {
      const match = DATA_URL_REGEX.exec(file.base64)

      if (match) {
        return {
          type: 'file',
          mediaType: match[1] || file.mime,
          data: match[2] ?? '',
          ...filename
        }
      }

      return {
        type: 'file',
        mediaType: file.mime,
        data: file.base64,
        ...filename
      }
    }

    return undefined
  })
}
