import { computed, shallowRef } from 'vue'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesItem, ChartSeriesRegistration } from '../../types/chartTypes'
import type { ChartProps } from './props'

/**
 * Merges prop-supplied chart data with slot-composed series registered dynamically via ChartContext.
 *
 * Объединяет данные графика из props с вложенными сериями, зарегистрированными через ChartContext.
 */
export class ChartData {
  /** Reactive map of slot-registered series keyed by name / Реактивная карта серий из слотов по имени */
  protected readonly registeredSeries = shallowRef<Map<string, ChartSeriesRegistration>>(new Map())

  /**
   * Constructor for ChartData.
   *
   * Конструктор для ChartData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartProps>
  ) {}

  /** Unified normalized list of all series (prop data + registered slot series) / Единый нормализованный список всех серий */
  readonly list = computed<ChartSeriesItem[]>(() => {
    const baseList = ChartMath.normalizeSeriesList(this.props.data, this.props.type ?? 'line')
    const registered = this.registeredSeries.value

    if (registered.size === 0) {
      return baseList
    }

    const result: ChartSeriesItem[] = []
    const seenNames = new Set<string>()

    for (const item of baseList) {
      const override = registered.get(item.name)

      if (override) {
        result.push({ ...override })
        seenNames.add(item.name)
      } else {
        result.push(item)
        seenNames.add(item.name)
      }
    }

    for (const [name, registration] of registered.entries()) {
      if (!seenNames.has(name)) {
        result.push({ ...registration })
      }
    }

    return result
  })

  /**
   * Registers or updates a slot-composed series entry.
   *
   * Регистрирует или обновляет запись серии, созданной в слоте.
   * @param registration series registration payload / данные регистрации серии
   */
  registerSeries(registration: ChartSeriesRegistration): void {
    const nextMap = new Map(this.registeredSeries.value)

    nextMap.set(registration.name, registration)
    this.registeredSeries.value = nextMap
  }

  /**
   * Removes a registered slot-composed series entry by name.
   *
   * Удаляет регистрацию вложенной серии по имени.
   * @param name series identifier / идентификатор серии
   */
  unregisterSeries(name: string): void {
    if (!this.registeredSeries.value.has(name)) {
      return
    }

    const nextMap = new Map(this.registeredSeries.value)

    nextMap.delete(name)
    this.registeredSeries.value = nextMap
  }
}
