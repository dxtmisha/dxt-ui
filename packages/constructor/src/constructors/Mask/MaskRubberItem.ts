// ai-none

import { ref } from 'vue'
import { forEach, getExp, strFill } from '@dxtmisha/functional'

/**
 * Class for storing counts of entered characters for elastic ("rubber") groups.
 *
 * Класс для хранения количества введённых символов для «резиновых» групп.
 */
export class MaskRubberItem {
  /** Map: group name -> entered length / Карта: имя группы -> введённая длина */
  protected readonly item = ref<Record<string, number>>({})

  /**
   * Checks whether group has a non-zero stored length.
   *
   * Проверяет, есть ли у группы ненулевая длина.
   * @param groupName group name / название группы
   * @returns true if group has a non-zero length / true, если длина группы больше нуля
   */
  is(groupName: string): boolean {
    return this.getByIndex(groupName) > 0
  }

  /**
   * Returns stored length for group (0 if none).
   *
   * Возвращает сохранённую длину группы (0 если нет).
   * @param groupName group name / название группы
   * @returns stored character count for group / сохранённое количество символов группы
   */
  getByIndex(groupName: string): number {
    return Object.hasOwn(this.item.value, groupName)
      ? (this.item.value[groupName] ?? 0)
      : 0
  }

  /**
   * Increments stored length for group by 1.
   *
   * Увеличивает сохранённую длину группы на 1.
   * @param groupName group name / название группы
   * @returns current instance / текущий экземпляр
   */
  add(groupName: string): this {
    this.item.value = {
      ...this.item.value,
      [groupName]: this.getByIndex(groupName) + 1
    }

    return this
  }

  /**
   * Resets all stored lengths.
   *
   * Сбрасывает все сохранённые длины.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.item.value = {}
    return this
  }

  /**
   * Expands mask by duplicating matched group placeholders according to stored lengths.
   *
   * Расширяет маску, дублируя плейсхолдеры групп по сохранённым длинам.
   * @param mask original mask / исходная маска
   * @returns expanded mask string / расширенная строка маски
   */
  expandMask(mask: string): string {
    if (mask === '') {
      return ''
    }

    let value = mask

    forEach(this.item.value, (length, index) => {
      if (length > 0 && index) {
        value = value.replace(
          getExp(index, 'gu', '((?:[:value])+)'),
          (all: string) => `${all}${strFill(index, length)}`
        )
      }
    })

    return value
  }

  /**
   * Decreases stored length for group by 1 (if > 0).
   *
   * Уменьшает сохранённую длину группы на 1 (если > 0).
   * @param groupName group name / название группы
   * @returns true if decreased / true, если уменьшено
   */
  pop(groupName: string): boolean {
    if (this.is(groupName)) {
      this.item.value = {
        ...this.item.value,
        [groupName]: this.getByIndex(groupName) - 1
      }

      return true
    }

    return false
  }
}
