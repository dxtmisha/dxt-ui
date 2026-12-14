import { forEach } from '@dxtmisha/functional-basic'
import type { TextPart } from 'ai'

/**
 * Manages accumulated AI text contents (`add`, `get`, `reset`)
 * and converts them into Vercel AI SDK `TextPart[]` blocks.
 *
 * Управляет накопленным текстовым содержимым для AI (`add`, `get`, `reset`)
 * и преобразует его в текстовые блоки `TextPart[]` Vercel AI SDK.
 */
export class AiContents {
  /** Accumulated contents / Накопленное содержимое */
  protected contents: string[] = []

  /**
   * Returns shallow copy of the accumulated contents.
   *
   * Возвращает поверхностную копию накопленного содержимого.
   * @returns accumulated contents / накопленное содержимое
   */
  get(): string[] {
    return [...this.contents]
  }

  /**
   * Appends content to the accumulated contents.
   *
   * Добавляет содержимое к накопленному содержимому.
   * @param content content string / строка содержимого
   * @returns current instance / текущий экземпляр
   */
  add(content: string): this {
    this.contents.push(content)
    return this
  }

  /**
   * Clears entire accumulated contents.
   *
   * Очищает все накопленное содержимое.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.contents = []
    return this
  }

  /**
   * Converts accumulated contents into Vercel AI SDK `TextPart[]` blocks.
   *
   * Преобразует накопленное содержимое в текстовые блоки `TextPart[]` Vercel AI SDK.
   * @returns array of text parts / массив текстовых частей
   */
  toParts(): TextPart[] {
    if (this.contents.length === 0) {
      return []
    }

    return forEach(this.contents, content => ({
      type: 'text',
      text: content
    }))
  }
}
