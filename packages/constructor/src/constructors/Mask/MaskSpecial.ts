// ai-none

import { computed } from 'vue'
import { forEach, isArray, isObjectNotArray } from '@dxtmisha/functional'

import type { MaskDate } from './MaskDate'
import type { MaskFormat } from './MaskFormat'
import type { MaskType } from './MaskType'

import type { FieldPatternItemOrFunction } from '../../types/fieldTypes'
import type {
  MaskMatchItem,
  MaskSpecialItem,
  MaskSpecialList,
  MaskSpecialProp
} from './basicTypes'
import type { MaskProps } from './props'

/**
 * Class for working with groups defined by special symbols.
 *
 * Класс для работы с группами, определёнными специальными символами.
 */
export class MaskSpecial {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param date date mask helper / объект помощник маски даты
   * @param format numeric/currency mask helper / объект помощник числовых масок
   * @param type mask type helper / объект помощник типа маски
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly date: () => MaskDate,
    protected readonly format: () => MaskFormat,
    protected readonly type: () => MaskType
  ) {
  }

  /**
   * Returns list of special symbols.
   *
   * Возвращает список специальных символов.
   */
  readonly item = computed<string[]>(() => {
    if (this.type().isCurrencyOrNumber()) {
      return this.format().getSpecial()
    }

    if (this.type().isTime()) {
      return this.date().getSpecialFull()
    }

    if (this.type().isDate()) {
      return this.date().getSpecialDate()
    }

    const special = this.special.value

    if (isArray(special)) {
      return special
    }

    if (isObjectNotArray(special)) {
      return Object.keys(special)
    }

    return special === '' ? [] : [special]
  })

  /**
   * Indexed set of special symbols for O(1) lookup.
   *
   * Индексированный набор специальных символов для поиска за O(1).
   */
  protected readonly itemSet = computed<ReadonlySet<string>>(() => new Set(this.item.value))

  /**
   * Returns special property (original definition).
   *
   * Возвращает свойство special (оригинальное определение).
   */
  protected readonly special = computed<MaskSpecialProp>(() => {
    if (this.type().isCurrencyOrNumber()) {
      return this.format().special
    }

    return this.props.special ?? '*'
  })

  /**
   * Returns map of only rubber-enabled groups.
   *
   * Возвращает карту только резиновых групп.
   * @returns map of rubber-enabled special groups / карта резиновых групп спецсимволов
   */
  get rubberList(): MaskSpecialList {
    const data: MaskSpecialList = Object.create(null)

    if (isObjectNotArray(this.special.value)) {
      forEach(this.special.value, (item, index) => {
        if (item?.rubber) {
          data[index] = item
        }
      })
    }

    return data
  }

  /**
   * Checks if group has default value.
   *
   * Проверяет, имеет ли группа значение по умолчанию.
   * @param groupName group name / название группы
   * @returns true if group defines a non-empty default value / true, если у группы задано непустое значение по умолчанию
   */
  isDefault(groupName: string): boolean {
    return Boolean(this.getDefault(groupName))
  }

  /**
   * Checks if symbol is special.
   *
   * Проверяет, является ли символ специальным.
   * @param char symbol to check / символ для проверки
   * @returns true if symbol is a special mask group / true, если символ является специальной группой маски
   */
  isSpecial(char: string): boolean {
    return this.itemSet.value.has(char)
  }

  /**
   * Returns default value for group.
   *
   * Возвращает значение по умолчанию для группы.
   * @param groupName group name / название группы
   * @returns default group value or undefined / значение по умолчанию для группы или undefined
   */
  getDefault(groupName: string): string | undefined {
    return this.getSpecialItem(groupName)?.defaultValue
  }

  /**
   * Returns matcher (regexp/string) for group.
   *
   * Возвращает выражение для проверки группы.
   * @param groupName group name / название группы
   * @returns match rule or undefined / правило сопоставления или undefined
   */
  getMatch(groupName: string): MaskMatchItem | undefined {
    return this.getSpecialItem(groupName)?.match
  }

  /**
   * Returns pattern definition for group.
   *
   * Возвращает pattern для группы.
   * @param groupName group name / название группы
   * @returns pattern definition or undefined / определение паттерна или undefined
   */
  getPattern(groupName: string): FieldPatternItemOrFunction | undefined {
    return this.getSpecialItem(groupName)?.pattern
  }

  /**
   * Returns view (display character) for group.
   *
   * Возвращает отображаемый символ для группы.
   * @param groupName group name / название группы
   * @returns display placeholder symbol or undefined / отображаемый символ-плейсхолдер или undefined
   */
  getView(groupName: string): string | undefined {
    return this.getSpecialItem(groupName)?.view
  }

  /**
   * Returns special group item data by name.
   *
   * Возвращает данные группы special по имени.
   * @param groupName group name / название группы
   * @returns special group configuration or undefined / конфигурация группы спецсимвола или undefined
   */
  protected getSpecialItem(groupName: string): MaskSpecialItem | undefined {
    const special = this.special.value

    if (
      isObjectNotArray(special)
      && Object.hasOwn(special, groupName)
    ) {
      return special[groupName]
    }

    return undefined
  }
}
