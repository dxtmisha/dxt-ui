// ai-none

import type { MaskItem } from './MaskItem'

/**
 * Class for working with the character input location.
 *
 * Класс для работы с местом ввода символа.
 */
export class MaskSelection {
  /** Selection value / Значение выделения */
  protected value: number = 0
  /** Immediate selection value / Значение непосредственного выделения */
  protected immediate: number = 0
  /** Shift flag / Флаг сдвига */
  protected shift: boolean = false

  /**
   * Constructor
   *
   * Конструктор
   * @param mask object for managing masks / объект управления маской
   */
  constructor(
    protected readonly mask: () => MaskItem
  ) {
  }

  /**
   * Getting the selection key number.
   *
   * Получение номера ключа выделения.
   * @returns current special character index / текущий индекс специального символа
   */
  get(): number {
    return this.value
  }

  /**
   * Returns the selection number for the first element that is a special symbol.
   *
   * Возвращает номер выделения для первого элемента, являющегося специальным символом.
   * @returns key of the first special character or 0 / ключ первого специального символа или 0
   */
  getFirst(): number {
    return this.mask().info.value[0]?.key ?? 0
  }

  /**
   * Getting the current key of the selected character.
   *
   * Получение текущего ключа выделенного символа.
   * @returns mask key at current focus position / ключ маски в текущей позиции фокуса
   */
  getFocus(): number {
    return this.getCharacter(this.value)
  }

  /**
   * Getting the key number of the nearest special character.
   *
   * Получение номера ключа ближайшего специального символа.
   * @returns mask key at immediate special position / ключ маски в позиции ближайшего спецсимвола
   */
  getImmediate(): number {
    return this.getCharacter(this.immediate)
  }

  /**
   * Getting the next key of the selected character.
   *
   * Получение следующего ключа выделенного символа.
   * @returns mask key at next special position / ключ маски в следующей позиции спецсимвола
   */
  getNext(): number {
    return this.getCharacter(this.value + 1)
  }

  /**
   * Returns the key of the first special character at or after the given mask position.
   *
   * Возвращает ключ первого специального символа на указанной позиции маски или после неё.
   * @param selection mask character index / индекс символа маски
   * @returns mask key of the next special character or undefined / ключ следующего спецсимвола или undefined
   */
  getNextKey(selection: number): number | undefined {
    for (const item of this.mask().info.value) {
      if (item.key >= selection) {
        return item.key
      }
    }

    return undefined
  }

  /**
   * Getting the previous key of the selected symbol.
   *
   * Получение предыдущего ключа выделенного символа.
   * @returns mask key at previous special position / ключ маски в предыдущей позиции спецсимвола
   */
  getPrevious(): number {
    return this.getCharacter(this.value - 1)
  }

  /**
   * Getting the number of the key shifted to the left direction.
   *
   * Получение номера ключа, сдвинутого в левом направлении.
   * @returns shifted caret position key / ключ позиции курсора со сдвигом
   */
  getShift(): number {
    if (this.shift) {
      return this.value > 0 ? (this.getCharacter(this.value - 1) + 1) : 0
    }

    return this.getFocus()
  }

  /**
   * Changing the selection key number.
   *
   * Изменение номера ключа выделения.
   * @param selection selection number / номер выделения
   * @returns current instance / текущий экземпляр
   */
  set(selection: number): this {
    this.value = selection
    return this
  }

  /**
   * Changes the selection key number according to the mask structure.
   *
   * Изменяет номер ключа выделения по структуре маски.
   * @param selection selection number / номер выделения
   * @param focus is the element in focus / элемент в фокусе ли
   * @returns current instance / текущий экземпляр
   */
  setByMask(selection: number, focus = true): this {
    if (focus) {
      let value: number | undefined
      let immediate: number | undefined

      this.mask().info.value.forEach((item) => {
        if (value === undefined && item.key >= selection) {
          value = item.index
        }

        if (item.key <= selection) {
          immediate = item.index
        }
      })

      this.set(value !== undefined ? value : this.mask().getLengthBySpecial())
      this.setImmediate(immediate ?? 0)
    }

    return this
  }

  /**
   * Changing the selection key for the nearest special character.
   *
   * Изменение ключа выделения для ближайшего специального символа.
   * @param immediate selection key number / номер ключа выделения
   * @returns current instance / текущий экземпляр
   */
  setImmediate(immediate: number): this {
    this.immediate = immediate
    return this
  }

  /**
   * Turning shift on or off.
   *
   * Включение или отключение сдвига.
   * @param shift value for shift / значение для сдвига
   * @returns current instance / текущий экземпляр
   */
  setShift(shift: boolean): this {
    this.shift = shift
    return this
  }

  /**
   * Resets the selection key for the nearest special character to the selection location.
   *
   * Сбрасывает ключ выделения для ближайшего специального символа до места выделения.
   * @returns current instance / текущий экземпляр
   */
  resetImmediate(): this {
    this.immediate = this.value <= 0 ? 0 : this.value - 1
    return this
  }

  /**
   * Move the selection location back by 1 step.
   *
   * Передвигаем место выделения назад на 1 шаг.
   * @returns current instance / текущий экземпляр
   */
  goBack(): this {
    if (this.value > 0) {
      this.value--
    }

    return this
  }

  /**
   * Move the selection location forward by 1 step.
   *
   * Передвигаем место выделения вперед на 1 шаг.
   * @returns current instance / текущий экземпляр
   */
  goNext(): this {
    if (this.value < this.mask().getLengthBySpecial()) {
      this.value++
    }

    return this
  }

  /**
   * Getting the key number at the selection location.
   *
   * Получение номера ключа по месту выделения.
   * @param selection selection location / место выделения
   * @returns mask key for the specified selection index / ключ маски для указанного индекса выделения
   */
  protected getCharacter(selection: number): number {
    for (const item of this.mask().info.value) {
      if (item.index >= selection) {
        return item.key
      }
    }

    return this.mask().getLength()
  }
}
