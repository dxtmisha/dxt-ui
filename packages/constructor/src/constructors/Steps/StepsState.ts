import type { ConstrEmit } from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import type { StepsEventData, StepsItem, StepsStatus } from './basicTypes'
import type { StepsProps } from './props'
import type { StepsEmits } from './types'

/**
 * Manages active step index, status calculation, linear restrictions, and navigation for Steps.
 *
 * Управляет индексом активного шага, расчётом статусов, линейными ограничениями и навигацией для Steps.
 */
export class StepsState {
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
    protected readonly props: Readonly<StepsProps>,
    protected readonly enabled: () => EnabledInclude,
    protected readonly model: () => ModelValueInclude<number>,
    protected readonly emits?: ConstrEmit<StepsEmits>
  ) {
  }

  /**
   * Checks whether a step is the currently active one.
   *
   * Проверяет, является ли шаг текущим активным.
   * @param index step index / индекс шага
   * @returns true if active / true, если активен
   */
  isActive(index: number): boolean {
    return index === this.getCurrent()
  }

  /**
   * Checks whether a step can be clicked by the user.
   *
   * Проверяет, доступен ли шаг для клика пользователем.
   * @param index step index / индекс шага
   * @returns true if clickable / true, если кликабелен
   */
  isItemClickable(index: number): boolean {
    const item = this.getItem(index)

    if (!item || !this.props.clickable || !this.enabled().isEnabled || this.isItemDisabled(index)) {
      return false
    }

    if (this.props.linear && index > this.getCurrent()) {
      return false
    }

    return true
  }

  /**
   * Checks whether a step is disabled.
   *
   * Проверяет, отключён ли шаг.
   * @param index step index / индекс шага
   * @returns true if disabled / true, если отключён
   */
  isItemDisabled(index: number): boolean {
    const item = this.getItem(index)
    return this.enabled().isDisabled || Boolean(item?.disabled)
  }

  /**
   * Returns the clamped zero-based index of the current active step.
   *
   * Возвращает ограниченный индекс текущего активного шага.
   * @returns current step index / текущий индекс шага
   */
  getCurrent(): number {
    const items = this.getItems()

    if (items.length === 0) {
      return 0
    }

    const raw = this.model().get() ?? this.props.modelValue ?? this.props.value ?? 0
    const numeric = Number.isFinite(raw) ? Math.floor(raw) : 0

    return Math.min(items.length - 1, Math.max(0, numeric))
  }

  /**
   * Returns the step configuration at the specified index.
   *
   * Возвращает конфигурацию шага по индексу.
   * @param index step index / индекс шага
   * @returns step item or undefined / элемент шага или undefined
   */
  getItem(index: number): StepsItem | undefined {
    return this.getItems()[index]
  }

  /**
   * Returns all configured step items.
   *
   * Возвращает все настроенные шаги.
   * @returns step items array / массив шагов
   */
  getItems(): readonly StepsItem[] {
    return this.props.items ?? []
  }

  /**
   * Computes the effective lifecycle status of a step.
   *
   * Вычисляет итоговый статус шага.
   * @param index step index / индекс шага
   * @returns effective status / итоговый статус
   */
  getItemStatus(index: number): StepsStatus {
    const item = this.getItem(index)

    if (item?.status) {
      return item.status
    }

    const current = this.getCurrent()

    if (index < current) {
      return 'finish'
    }

    if (index === current) {
      return this.props.status ?? 'process'
    }

    return 'wait'
  }

  /**
   * Sets the current active step index, clamping to available items.
   *
   * Устанавливает индекс активного шага с ограничением по длине списка.
   * @param index target index / целевой индекс
   * @returns committed step index / применённый индекс шага
   */
  setCurrent(index: number): number {
    const items = this.getItems()

    if (items.length === 0) {
      return 0
    }

    if (!this.enabled().isEnabled || Number.isNaN(index)) {
      return this.getCurrent()
    }

    const clamped = Math.min(items.length - 1, Math.max(0, Math.floor(index)))
    const previous = this.getCurrent()
    const item = items[clamped]

    if (!item || item.disabled) {
      return previous
    }

    if (clamped !== previous) {
      this.model().set(clamped)

      const eventData: StepsEventData = {
        index: clamped,
        item,
        status: this.getItemStatus(clamped)
      }

      this.emits?.('change', clamped, eventData)
    }

    return clamped
  }

  /**
   * Advances to the next non-disabled step.
   *
   * Переходит к следующему доступному шагу.
   * @returns resulting step index / итоговый индекс шага
   */
  next(): number {
    const items = this.getItems()
    const current = this.getCurrent()

    for (let candidate = current + 1; candidate < items.length; candidate++) {
      if (!items[candidate]?.disabled) {
        return this.setCurrent(candidate)
      }
    }

    return current
  }

  /**
   * Moves back to the previous non-disabled step.
   *
   * Переходит к предыдущему доступному шагу.
   * @returns resulting step index / итоговый индекс шага
   */
  previous(): number {
    const items = this.getItems()
    const current = this.getCurrent()

    for (let candidate = current - 1; candidate >= 0; candidate--) {
      if (!items[candidate]?.disabled) {
        return this.setCurrent(candidate)
      }
    }

    return current
  }

  /**
   * Selects a step via user interaction if allowed.
   *
   * Выбирает шаг при пользовательском действии, если переход разрешён.
   * @param index step index / индекс шага
   */
  select(index: number): void {
    const item = this.getItem(index)

    if (!item || !this.isItemClickable(index)) {
      return
    }

    const eventData: StepsEventData = {
      index,
      item,
      status: this.getItemStatus(index)
    }

    this.emits?.('click', index, eventData)
    this.setCurrent(index)
  }
}
