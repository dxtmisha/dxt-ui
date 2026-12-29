import { computed, shallowRef } from 'vue'

import type { ChartDownsample } from '../../classes/Chart/ChartDownsample'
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
   * @param downsample lazy getter for optional ChartDownsample instance / ленивый геттер необязательного экземпляра ChartDownsample
   */
  constructor(
    protected readonly props: Readonly<ChartProps>,
    protected readonly downsample: () => ChartDownsample | undefined
  ) {}

  /** Unified normalized list of all series (prop data + registered slot series, lazily downsampled when `maxPoints >= 2`) / Единый нормализованный список всех серий */
  readonly list = computed<ChartSeriesItem[]>(() => {
    const baseList = ChartMath.normalizeSeriesList(this.props.data, this.props.type ?? 'line')
    const registered = this.registeredSeries.value
    let mergedList: ChartSeriesItem[]

    if (registered.size === 0) {
      mergedList = baseList
    } else {
      mergedList = []
      const seenNames = new Set<string>()

      for (const item of baseList) {
        const override = registered.get(item.name)

        if (override) {
          mergedList.push({ ...override })
          seenNames.add(item.name)
        } else {
          mergedList.push(item)
          seenNames.add(item.name)
        }
      }

      for (const [name, registration] of registered.entries()) {
        if (!seenNames.has(name)) {
          mergedList.push({ ...registration })
        }
      }
    }

    const downsampler = this.downsample()

    if (!downsampler) {
      return mergedList
    }

    return downsampler.downsampleSeriesList(mergedList, this.props.direction ?? 'x')
  })

  /**
   * Registers or updates a slot-composed series entry.
   *
   * Регистрирует или обновляет запись серии, созданной в слоте.
   * @param registration series registration payload / данные регистрации серии
   */
  registerSeries(registration: ChartSeriesRegistration): void {
    const existing = this.registeredSeries.value.get(registration.name)

    if (existing && ChartData.isSameRegistration(existing, registration)) {
      return
    }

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

  /**
   * Checks whether two series registration payloads are structurally equivalent to avoid redundant reactive updates.
   *
   * Проверяет структурную эквивалентность двух регистраций серий для исключения лишних реактивных обновлений.
   * @param first existing registration / существующая регистрация
   * @param second incoming registration / новая регистрация
   * @returns true if registrations have identical metadata and points / true при совпадении данных
   */
  protected static isSameRegistration(
    first: ChartSeriesRegistration,
    second: ChartSeriesRegistration
  ): boolean {
    if (
      first.name !== second.name
      || first.label !== second.label
      || first.type !== second.type
      || first.direction !== second.direction
      || first.palette !== second.palette
      || first.data.length !== second.data.length
    ) {
      return false
    }

    if (first.paletteGradient?.[0] !== second.paletteGradient?.[0]
      || first.paletteGradient?.[1] !== second.paletteGradient?.[1]) {
      return false
    }

    if (first.data !== second.data) {
      for (let index = 0; index < first.data.length; index++) {
        const pointA = first.data[index]
        const pointB = second.data[index]

        if (
          pointA.label !== pointB.label
          || pointA.size !== pointB.size
          || pointA.value !== pointB.value
          || pointA.open !== pointB.open
          || pointA.high !== pointB.high
          || pointA.low !== pointB.low
          || pointA.close !== pointB.close
          || pointA.min !== pointB.min
          || pointA.q1 !== pointB.q1
          || pointA.median !== pointB.median
          || pointA.q3 !== pointB.q3
          || pointA.max !== pointB.max
          || pointA.isTotal !== pointB.isTotal
          || pointA.palette !== pointB.palette
          || pointA.showLabel !== pointB.showLabel
          || JSON.stringify(pointA.outliers ?? null) !== JSON.stringify(pointB.outliers ?? null)
          || JSON.stringify(pointA.x) !== JSON.stringify(pointB.x)
          || JSON.stringify(pointA.y ?? null) !== JSON.stringify(pointB.y ?? null)
        ) {
          return false
        }
      }
    }

    return JSON.stringify(first.attrs ?? null) === JSON.stringify(second.attrs ?? null)
  }
}
