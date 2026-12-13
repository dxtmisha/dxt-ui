import { forEach } from '@dxtmisha/functional-basic'
import type { FilePart } from 'ai'
import type { AiFileItem } from '../types/aiTypes'

/**
 * Converts a list of `AiFileItem` entries into Vercel AI SDK `FilePart[]` blocks.
 *
 * Преобразует список элементов `AiFileItem` в блоки `FilePart[]` Vercel AI SDK.
 * @param items file or image items / элементы файлов или изображений
 * @returns array of file parts / массив частей файлов
 */
export function toAiFileParts(items: AiFileItem[]): FilePart[] {
  return forEach(items, (file): FilePart | undefined => {
    const filename = file.filename ? { filename: file.filename } : {}

    if (file.url) {
      return {
        type: 'file',
        mediaType: file.mime,
        data: new URL(file.url),
        ...filename
      }
    }

    if (file.base64 !== undefined) {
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
