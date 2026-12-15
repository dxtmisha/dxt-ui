import { ErrorCenter, forEach } from '@dxtmisha/functional-basic'
import type { FilePart } from 'ai'
import { parseAiDataUrl } from './parseAiDataUrl'
import type { AiFileItem } from '../types/aiTypes'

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
 * Builds a normalized Vercel AI SDK `FilePart` object, attaching `filename` only when non-empty.
 *
 * Формирует нормализованный объект `FilePart` Vercel AI SDK, добавляя `filename` только при его наличии.
 * @param mediaType resolved MIME type / итоговый MIME-тип
 * @param data parsed URL or base64 string payload / разобранный URL или строка base64
 * @param filename optional file name / опциональное имя файла
 * @returns normalized file part / нормализованная часть файла
 */
function toFilePart(
  mediaType: string,
  data: URL | string,
  filename?: string
): FilePart {
  if (filename) {
    return {
      type: 'file',
      mediaType,
      data,
      filename
    }
  }

  return {
    type: 'file',
    mediaType,
    data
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

  return forEach(items, (file): FilePart | undefined => {
    if (file.url) {
      const parsedUrl = parseFileUrl(file.url)

      if (parsedUrl) {
        return toFilePart(file.mime, parsedUrl, file.filename)
      }
    }

    if (file.base64 !== undefined) {
      const parsedDataUrl = parseAiDataUrl(file.base64)

      if (parsedDataUrl) {
        return toFilePart(
          parsedDataUrl.mime || file.mime,
          parsedDataUrl.base64,
          file.filename
        )
      }

      return toFilePart(file.mime, file.base64, file.filename)
    }

    return undefined
  })
}
