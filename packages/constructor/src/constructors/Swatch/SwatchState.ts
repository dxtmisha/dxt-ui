import { type ConstrEmit, isArray } from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import type { SwatchEventData, SwatchItem, SwatchValue } from './basicTypes'
import type { SwatchProps } from './props'
import type { SwatchEmits } from './types'

/**
 * Manages single/multiple selection, out-of-stock guards, and selected labels for Swatch.
 *
 * Управляет одиночным/множественным выбором, блокировкой отсутствующих вариантов и подписью выбора для Swatch.
 */
export class SwatchState {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param enabled enabled state getter / геттер состояния активности
   * @param model model value synchronizer getter / геттер синхронизации модели
   * @param emits event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<SwatchProps>,
    protected readonly enabled: () => EnabledInclude,
    protected readonly model: () => ModelValueInclude<SwatchValue>,
    protected readonly emits?: ConstrEmit<SwatchEmits>
  ) {
  }

  /**
   * Whether an option cannot be interacted with.
   *
   * Отключено ли взаимодействие с указанным вариантом.
   * @param item swatch item / элемент варианта
   * @returns true if disabled / true, если отключён
   */
  isItemDisabled(item: SwatchItem): boolean {
    if (this.enabled().isDisabled || item.disabled) {
      return true
    }

    return Boolean(item.outOfStock && !this.props.allowOutOfStockClick)
  }

  /**
   * Whether the given option value is currently selected.
   *
   * Выбран ли указанный вариант.
   * @param itemValue option value / значение варианта
   * @returns true if selected / true, если выбран
   */
  isSelected(itemValue: string | number): boolean {
    const current = this.getValue()

    if (this.props.multiple) {
      return isArray(current) && current.includes(itemValue)
    }

    return current === itemValue
  }

  /**
   * Returns all configured swatch items.
   *
   * Возвращает все доступные варианты.
   * @returns items array / массив вариантов
   */
  getItems(): readonly SwatchItem[] {
    return this.props.items ?? []
  }

  /**
   * Returns currently selected item objects.
   *
   * Возвращает объекты выбранных вариантов.
   * @returns selected items / выбранные варианты
   */
  getSelectedItems(): SwatchItem[] {
    const current = this.getValue()

    if (this.props.multiple) {
      if (!isArray(current) || current.length === 0) {
        return []
      }

      const selectedSet = new Set(current)

      return this.getItems().filter(item => selectedSet.has(item.value))
    }

    if (current === undefined) {
      return []
    }

    return this.getItems().filter(item => item.value === current)
  }

  /**
   * Returns a human-readable summary of the selected label(s).
   *
   * Возвращает строковое представление выбранных вариантов.
   * @returns joined label string / строка названий
   */
  getSelectedLabel(): string {
    return this.getSelectedItems()
      .map(item => item.label)
      .join(', ')
  }

  /**
   * Returns the current normalized model value.
   *
   * Возвращает текущее нормализованное значение модели.
   * @returns current value / текущее значение
   */
  getValue(): SwatchValue {
    return this.model().get()
  }

  /**
   * Clears the current selection.
   *
   * Сбрасывает текущий выбор.
   */
  clear(): void {
    if (!this.enabled().isEnabled) {
      return
    }

    const current = this.getValue()

    if (this.props.multiple) {
      if (isArray(current) && current.length === 0) {
        return
      }

      this.model().set([])
      return
    }

    if (current !== undefined) {
      this.model().set(undefined)
    }
  }

  /**
   * Selects or toggles a swatch option by value.
   *
   * Выбирает или переключает вариант по значению.
   * @param value option value / значение варианта
   * @returns resulting model value / итоговое значение модели
   */
  select(value: string | number): SwatchValue {
    const item = this.getItems().find(entry => entry.value === value)
    const current = this.getValue()

    if (!item || !this.enabled().isEnabled || this.isItemDisabled(item)) {
      return current
    }

    let nextValue: SwatchValue
    let nextSelected: boolean

    if (this.props.multiple) {
      const list = isArray(current) ? [...current] : []
      const existingIndex = list.indexOf(value)

      if (existingIndex >= 0) {
        list.splice(existingIndex, 1)
        nextSelected = false
      } else {
        list.push(value)
        nextSelected = true
      }

      nextValue = list
    } else if (current === value && this.props.allowEmpty) {
      nextValue = undefined
      nextSelected = false
    } else if (current === value) {
      return current
    } else {
      nextValue = value
      nextSelected = true
    }

    this.model().set(nextValue)

    const eventData: SwatchEventData = {
      value: nextValue,
      item,
      selected: nextSelected
    }

    this.emits?.('change', nextValue, eventData)
    return nextValue
  }
}
