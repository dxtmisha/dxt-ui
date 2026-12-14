import type { FilePart } from 'ai'
import { toAiFileParts } from '../../functions/toAiFileParts'
import type { AiFileItem } from '../../types/aiTypes'

/**
 * Manages accumulated AI file attachments (`add`, `get`, `reset`)
 * and converts them into Vercel AI SDK `FilePart[]` blocks.
 *
 * Управляет накопленными файлами для AI (`add`, `get`, `reset`)
 * и преобразует их в блоки `FilePart[]` Vercel AI SDK.
 */
export class AiFiles<TItem extends AiFileItem = AiFileItem> {
  /** Accumulated file list / Накопленный список файлов */
  protected items: TItem[] = []

  /**
   * Returns shallow copy of the accumulated file list with cloned items.
   *
   * Возвращает поверхностную копию накопленного списка файлов с клонированными элементами.
   * @returns accumulated file list / накопленный список файлов
   */
  get(): TItem[] {
    if (this.items.length === 0) {
      return []
    }

    return this.items.map(item => ({ ...item }))
  }

  /**
   * Appends a file to the accumulated file list.
   *
   * Добавляет файл к накопленному списку файлов.
   * @param file file item / элемент файла
   * @returns current instance / текущий экземпляр
   */
  add(file: TItem): this {
    this.items.push({ ...file })
    return this
  }

  /**
   * Clears entire accumulated file list.
   *
   * Очищает весь накопленный список файлов.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.items = []
    return this
  }

  /**
   * Converts accumulated files into Vercel AI SDK `FilePart[]` blocks.
   *
   * Преобразует накопленные файлы в блоки `FilePart[]` Vercel AI SDK.
   * @returns array of file parts / массив частей файлов
   */
  toParts(): FilePart[] {
    return toAiFileParts(this.items)
  }
}
