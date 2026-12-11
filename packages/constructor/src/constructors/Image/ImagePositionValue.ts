// ai-none

/**
 * Normalizes the position of an image along either axis.
 *
 * Нормализует положение изображения по любой из осей.
 */
export class ImagePositionValue {
  /**
   * Falls back to center for empty values or CSS declaration separators.
   *
   * Возвращает center для пустых значений и строк с разделителем CSS-деклараций.
   * @param value axis position / положение по оси
   * @returns CSS position / позиция в CSS
   */
  static get(value?: string | number | null): string {
    const position = value?.toString()
    return position && !position.includes(';') ? position : 'center'
  }
}
