/**
 * Manages accumulated AI system prompt text (`add`, `get`, `reset`, `toSystem`).
 *
 * Управляет накопленным системным prompt для AI (`add`, `get`, `reset`, `toSystem`).
 */
export class AiPrompt {
  /** Accumulated prompt string / Накопленная строка prompt */
  protected prompt: string = ''

  /**
   * Returns accumulated prompt prefix.
   *
   * Возвращает накопленный префикс prompt.
   * @returns prompt string / строка prompt
   */
  get(): string {
    return this.prompt
  }

  /**
   * Appends a new line to the accumulated prompt block.
   *
   * Добавляет новую строку к накопленному блоку prompt.
   * @param prompt prompt string to append / строка prompt для добавления
   * @returns current instance / текущий экземпляр
   */
  add(prompt: string): this {
    this.prompt += `\n${prompt}`
    return this
  }

  /**
   * Clears entire accumulated prompt.
   *
   * Полностью очищает накопленный prompt.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.prompt = ''
    return this
  }

  /**
   * Returns trimmed system prompt string or `undefined` when empty.
   *
   * Возвращает очищенный от пробелов системный prompt или `undefined`, если он пуст.
   * @returns trimmed system prompt or undefined / системный prompt или undefined
   */
  toSystem(): string | undefined {
    const trimmed = this.prompt.trim()
    return trimmed.length > 0 ? trimmed : undefined
  }
}
