// ai-none

import { computed } from 'vue'

import type { MaskCharacter } from './MaskCharacter'
import type { MaskItem } from './MaskItem'
import type { MaskSpecial } from './MaskSpecial'

/**
 * Class for getting basic input values.
 *
 * Класс для получения базовых вводимых значений.
 */
export class MaskValueBasic {
  /**
   * Constructor
   *
   * Конструктор
   * @param character object for managing entered character / объект для управления введённым символом
   * @param mask object for managing masks / объект управления маской
   * @param special object for working with special characters / объект для работы со специальными символами
   */
  constructor(
    protected readonly character: () => MaskCharacter,
    protected readonly mask: () => MaskItem,
    protected readonly special: () => MaskSpecial
  ) {
  }

  /**
   * Receiving basic standard characters list preserving Unicode code points.
   *
   * Получение списка базовых стандартных символов с сохранением кодовых точек Unicode.
   */
  readonly chars = computed<string[]>(() => {
    const character = this.character().item.value
    const value: string[] = []
    let key = 0

    for (const char of this.mask().item.value) {
      if (!this.special().isSpecial(char)) {
        value.push(char)
      } else if (key in character) {
        value.push(String(character[key++]))
      } else {
        break
      }
    }

    return value
  })

  /**
   * Receiving basic standard values.
   *
   * Получение базовых стандартных значений.
   */
  readonly item = computed<string>(() => this.chars.value.join(''))

  /**
   * Checks if the values are filled in.
   *
   * Проверяет, заполнены ли значения.
   * @returns true if basic value is non-empty / true, если базовое значение не пустое
   */
  is(): boolean {
    return this.getLength() > 0
  }

  /**
   * Getting the character from the basic standard values by its key number.
   *
   * Получение символа из базовых стандартных значений по его номеру ключа.
   * @param index key number / номер ключа
   * @returns character at index or undefined / символ по индексу или undefined
   */
  getChar(index: number): string | undefined {
    return this.chars.value[index]
  }

  /**
   * Getting the length of basic standard values in characters.
   *
   * Получение длины базовых стандартных значений в символах.
   * @returns length of basic value / длина базового значения
   */
  getLength(): number {
    return this.chars.value.length
  }

  /**
   * Converts a mask character index to a UTF-16 code-unit offset for native input selection.
   *
   * Преобразует индекс символа маски в смещение UTF-16 для нативного выделения в поле ввода.
   * @param index character index / индекс символа
   * @param value optional input value string / опциональная строка значения ввода
   * @returns UTF-16 code-unit offset / смещение в кодовых единицах UTF-16
   */
  getSelectionOffset(index: number, value?: string): number {
    const chars = value === undefined ? this.chars.value : Array.from(value)
    const limit = Math.min(Math.max(0, index), chars.length)
    let offset = 0

    for (let current = 0; current < limit; current++) {
      offset += chars[current]?.length ?? 0
    }

    return offset
  }
}
