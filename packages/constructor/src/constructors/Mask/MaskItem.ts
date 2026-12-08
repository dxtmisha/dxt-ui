// ai-none

import { computed } from 'vue'
import { isArray } from '@dxtmisha/functional'

import type { MaskCharacterLength } from './MaskCharacterLength'
import type { MaskDate } from './MaskDate'
import type { MaskFormat } from './MaskFormat'
import type { MaskRubberItem } from './MaskRubberItem'
import type { MaskSpecial } from './MaskSpecial'
import type { MaskType } from './MaskType'

import type { MaskList, MaskSpecialInfo } from './basicTypes'
import type { MaskProps } from './props'

/**
 * Class for working with a mask.
 *
 * Класс для работы с маской.
 */
export class MaskItem {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param characterLength object for managing input length / объект управления длиной ввода
   * @param date object for working with date types / объект для работы с типом даты
   * @param format object for managing numeric mask types / объект для управления числовыми типами масок
   * @param rubberItem object for working with rubber elements / объект для работы с резиновыми элементами
   * @param special object for working with special characters / объект для работы со специальными символами
   * @param type object for working with the mask type / объект для работы с типом маски
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly characterLength: () => MaskCharacterLength,
    protected readonly date: () => MaskDate,
    protected readonly format: () => MaskFormat,
    protected readonly rubberItem: () => MaskRubberItem,
    protected readonly special: () => MaskSpecial,
    protected readonly type: () => MaskType
  ) {
  }

  /**
   * Returns the current mask.
   *
   * Возвращает текущую маску.
   */
  readonly item = computed<string[]>(() => {
    if (this.type().isCurrencyOrNumber()) {
      return this.format().mask
    }

    if (this.type().isDate()) {
      return this.date().mask
    }

    return this.basic
  })

  /**
   * Returns an array with information about the location of all special characters.
   *
   * Возвращает массив с информацией о расположении всех специальных символов.
   */
  readonly info = computed<MaskSpecialInfo[]>(() => {
    const data: MaskSpecialInfo[] = []
    let index = 0

    this.item.value.forEach((char, key) => {
      if (this.special().isSpecial(char)) {
        data.push({
          index,
          key,
          char
        })

        index++
      }
    })

    return data
  })

  /**
   * Returns the length of the mask or the maximum length of masks if there are several.
   *
   * Возвращает длину маски или максимальную длину масок, если их несколько.
   */
  readonly maxLength = computed<number>(() => {
    const length = this.item.value.length

    if (
      !this.type().isCurrencyOrNumber()
      && !this.type().isDate()
    ) {
      const mask = this.getMask()

      if (isArray(mask)) {
        return Math.max(
          length,
          ...mask.map(item => Array.from(item).length)
        )
      }
    }

    return length
  })

  /**
   * Returns the mask symbol by its index.
   *
   * Возвращает символ маски по его индексу.
   * @param index index of the symbol's location / индекс расположения символа
   * @returns mask character at index or empty string / символ маски по индексу или пустая строка
   */
  get(index: number): string {
    return this.item.value[index] ?? ''
  }

  /**
   * Returns the last location index of the specified symbol starting from selection.
   *
   * Возвращает последний индекс нахождения указанного символа начиная с selection.
   * @param char input symbol / символ ввода
   * @param selection minimum index for search / минимальный индекс для поиска
   * @returns matched index or selection if not found / найденный индекс или selection, если не найдено
   */
  getByChar(
    char: string,
    selection: number = -1
  ): number {
    const list = this.item.value
    const minIndex = Math.max(0, selection)

    for (let index = list.length - 1; index >= minIndex; index--) {
      if (list[index] === char) {
        return index
      }
    }

    return selection
  }

  /**
   * Returns the length of the active mask.
   *
   * Возвращает длину активной маски.
   * @returns active mask character count / длина активной маски в символах
   */
  getLength(): number {
    return this.item.value.length
  }

  /**
   * Returns the length of only special characters.
   *
   * Возвращает длину только из специальных символов.
   * @returns special characters count / количество специальных символов
   */
  getLengthBySpecial(): number {
    return this.info.value.length
  }

  /**
   * Returns how many special characters were highlighted.
   *
   * Возвращает, сколько специальных символов было выделено.
   * @param start start of selection / начало выделения
   * @param end end of selection / конец выделения
   * @returns count of special characters in range (1 if start equals end) / количество спецсимволов в диапазоне (1, если start равен end)
   */
  getQuantity(
    start: number,
    end: number
  ): number {
    if (start === end) {
      return 1
    }

    let quantity = 0
    const limit = Math.min(end, this.item.value.length)

    for (let index = Math.max(0, start); index < limit; index++) {
      if (this.special().isSpecial(this.get(index))) {
        quantity++
      }
    }

    return quantity
  }

  /**
   * Returns the expanded active mask as an array of characters.
   *
   * Возвращает расширенную активную маску в виде массива символов.
   * @returns array of mask characters / массив символов маски
   */
  protected get basic(): string[] {
    return Array.from(this.rubberItem().expandMask(this.maskActive))
  }

  /**
   * Returns the active mask.
   *
   * Возвращает активную маску.
   * @returns active mask template string / строка шаблона активной маски
   */
  protected get maskActive(): string {
    const mask = this.getMask()

    if (isArray(mask)) {
      const length = this.characterLength().get()
      return mask.find(item => this.getSpecialLength(item) >= length) || mask[mask.length - 1] || ''
    }

    return mask
  }

  /**
   * Returns a list of masks.
   *
   * Возвращает список масок.
   * @returns mask string or array of masks / строка маски или массив масок
   */
  protected getMask(): MaskList {
    return this.props.mask ?? ''
  }

  /**
   * Returns the number of special characters in the given mask.
   *
   * Возвращает количество специальных символов в указанной маске.
   * @param mask selected mask / выбранная маска
   * @returns special characters count / количество специальных символов
   */
  protected getSpecialLength(mask: string): number {
    let count = 0

    for (const char of mask) {
      if (this.special().isSpecial(char)) {
        count++
      }
    }

    return count
  }
}
