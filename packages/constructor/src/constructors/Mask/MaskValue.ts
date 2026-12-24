// ai-none

import { computed, watch } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { MaskDate } from './MaskDate'
import type { MaskFormat } from './MaskFormat'
import type { MaskItem } from './MaskItem'
import type { MaskSpecial } from './MaskSpecial'
import type { MaskType } from './MaskType'
import type { MaskValueBasic } from './MaskValueBasic'

import { FIELD_GROUP_DEFAULT, type FieldMaskItem, type FieldMasks } from '../../types/fieldTypes'
import { MASK_CHAR_DELETE } from './basicTypes'
import type { MaskProps } from './props'

/**
 * Class for transforming the entered data into the final result.
 *
 * Класс для преобразования введенных данных в конечный результат.
 */
export class MaskValue extends DesignLifecycleAbstract {
  /** Cached previous group info for date locale updates / Кэшированная предыдущая информация о группах для смены локали даты */
  protected infoCache?: FieldMasks
  /** Last evaluated date group info / Последняя вычисленная информация о группах даты */
  protected lastDateInfo?: FieldMasks
  /** Last evaluated date mask signature / Последняя сигнатура маски даты */
  protected lastDateMaskKey?: string

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param date object for working with date types / объект для работы с типом даты
   * @param format object for managing numeric mask types / объект для управления числовыми типами масок
   * @param mask object for managing masks / объект управления маской
   * @param special object for working with special characters / объект для работы со специальными символами
   * @param type object for working with the mask type / объект для работы с типом маски
   * @param valueBasic object for working with base values / объект для работы с базовыми значениями
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly date: () => MaskDate,
    protected readonly format: () => MaskFormat,
    protected readonly mask: () => MaskItem,
    protected readonly special: () => MaskSpecial,
    protected readonly type: () => MaskType,
    protected readonly valueBasic: () => MaskValueBasic
  ) {
    super()
  }

  /** Receiving a list with information about standard values / Получение списка с информацией о стандартных значениях */
  readonly info = computed<FieldMasks>(() => {
    const standard = this.valueBasic().chars.value
    const mask = this.mask().item.value
    const data: FieldMasks = Object.create(null)

    mask.forEach((char, index) => {
      if (this.special().isSpecial(char)) {
        const value = this.add(data, char)

        if (
          this.isStandard(index)
          && standard[index] !== MASK_CHAR_DELETE
        ) {
          value.chars.push(String(standard[index]))
        }

        value.maxLength++
        value.end = value.maxLength === value.chars.length
        value.full = this.special().isDefault(char) || value.end
        value.value = value.full ? value.chars.join('') : ''
      }
    })

    if (this.type().isDate()) {
      const maskKey = mask.join('')

      if (
        this.lastDateMaskKey !== undefined
        && maskKey !== this.lastDateMaskKey
      ) {
        this.infoCache = this.lastDateInfo && this.isFullInfo(this.lastDateInfo)
          ? this.lastDateInfo
          : undefined
      } else {
        this.infoCache = undefined
      }

      this.lastDateMaskKey = maskKey
      this.lastDateInfo = data
    } else {
      this.infoCache = undefined
      this.lastDateMaskKey = undefined
      this.lastDateInfo = undefined
    }

    return data
  })

  /** Final value (shortcut) / Финальное значение (ярлык) */
  readonly item = computed<string>(() => this.getValue(this.info.value))

  /** Checks if the mask is fully filled / Проверяет, полностью ли заполнена маска */
  readonly isFull = computed<boolean>(() => this.isFullInfo(this.info.value))

  /** Checks if the mask is fully filled by length / Проверяет, полностью ли заполнена маска по длине */
  readonly isEnd = computed<boolean>(() => {
    const items = Object.values(this.info.value)

    if (items.length === 0) {
      return false
    }

    for (const item of items) {
      if (!item.end) {
        return false
      }
    }

    return true
  })

  /** Returns the final form of the value / Возвращает финальный вид значения */
  protected readonly valueFinal = computed<string>(() => {
    const basic = this.valueBasic().chars.value
    const basicLength = basic.length

    if (basicLength === 0) {
      return ''
    }

    const mask = this.mask().item.value
    const maskLength = mask.length
    let data = ''

    for (let index = 0; index < maskLength; index++) {
      const char = index < basicLength ? basic[index] : undefined

      if (char !== undefined && char !== MASK_CHAR_DELETE) {
        data += char
      } else if (mask[index]) {
        const defaultValue = this.special().getDefault(mask[index])

        if (defaultValue) {
          data += defaultValue
        }
      }
    }

    return data
  })

  /**
   * Getting full information for global verification.
   *
   * Получение полной информации для глобальной проверки.
   * @returns global validation group item / элемент группы для глобальной проверки
   */
  getForCheck(): FieldMaskItem {
    const value = this.item.value
    const chars = Array.from(value)

    return {
      group: FIELD_GROUP_DEFAULT,
      value,
      maxLength: chars.length,
      full: this.isFull.value,
      end: this.isEnd.value,
      chars
    }
  }

  /**
   * Getting information for a specific group.
   *
   * Получение информации для конкретной группы.
   * @param groupName group name / название группы
   * @returns group mask item or undefined / элемент группы маски или undefined
   */
  getInfoItem(groupName: string): FieldMaskItem | undefined {
    const info = this.info.value
    return Object.hasOwn(info, groupName) ? info[groupName] : undefined
  }

  /**
   * Returns old values.
   *
   * Возвращает старые значения.
   * @returns cached or current formatted value / кэшированное или текущее отформатированное значение
   */
  getValueCache(): string {
    if (this.type().isDate()) {
      const info = this.info.value

      if (
        this.infoCache
        && this.isFullInfo(this.infoCache)
      ) {
        return this.getValue(this.infoCache)
      }

      return this.getValue(info)
    }

    return this.item.value
  }

  /**
   * Keeps computed date mask tracking warm when mounted so post-mount reactive edits update lastDateInfo cleanly.
   *
   * Поддерживает актуальность расчёта маски даты при монтировании, чтобы реактивные правки обновляли lastDateInfo.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        this.info,
        () => undefined,
        { immediate: true }
      )
    )
  }

  /**
   * Clears cached date info on unmount.
   *
   * Очищает кэшированную информацию о дате при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.infoCache = undefined
    this.lastDateInfo = undefined
    this.lastDateMaskKey = undefined
  }

  /**
   * Checks if all groups in the specified info map are filled.
   *
   * Проверяет, заполнены ли все группы в переданной карте информации.
   * @param info data information / информация о данных
   * @returns true if every group in info is marked full / true, если каждая группа в info заполнена
   */
  protected isFullInfo(info: FieldMasks): boolean {
    const items = Object.values(info)

    if (items.length === 0) {
      return false
    }

    for (const item of items) {
      if (!item.full) {
        return false
      }
    }

    return true
  }

  /**
   * Checks if there is a value by the key number in the basic values.
   *
   * Проверяет, есть ли значение по номеру ключа в базовых значениях.
   * @param index key number / номер ключа
   * @returns true if a basic character exists at index / true, если символ присутствует по индексу
   */
  protected isStandard(index: number): boolean {
    return Boolean(this.valueBasic().getChar(index))
  }

  /**
   * Returns values based on the specified data information structure.
   *
   * Возвращает значения по указанной структуре информации о данных.
   * @param info data information / информация о данных
   * @returns formatted output value / отформатированное итоговое значение
   */
  protected getValue(info: FieldMasks): string {
    if (this.type().isCurrencyOrNumber()) {
      return this.format().getValueStandard(info)
    }

    if (this.type().isDate()) {
      if (this.isFullInfo(info)) {
        return this.date().getValueStandard(info)
      }

      return ''
    }

    if (
      this.props.fullOnly
      && !this.isFullInfo(info)
    ) {
      return ''
    }

    return this.valueFinal.value
  }

  /**
   * Adding a new character to the list divided by groups if it is not there and returning the property of the given group.
   *
   * Добавление нового символа в список, разделенный по группам, если его там нет, и возвращение свойства данной группы.
   * @param data data for verification / данные для проверки
   * @param groupName group name / название группы
   * @returns group mask item / элемент группы маски
   */
  protected add(data: FieldMasks, groupName: string): FieldMaskItem {
    if (!Object.hasOwn(data, groupName)) {
      data[groupName] = {
        group: groupName,
        value: '',
        maxLength: 0,
        full: false,
        end: false,
        chars: []
      }
    }

    return data[groupName] as FieldMaskItem
  }
}
