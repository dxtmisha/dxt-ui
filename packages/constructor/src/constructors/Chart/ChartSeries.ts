import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { forEach } from '@dxtmisha/functional-basic'

import type { ChartScale } from '../../classes/Chart/ChartScale'
import type {
  ChartCoordinateItem,
  ChartCoordinateList,
  ChartLegendItem,
  ChartPeerPoint,
  ChartSeriesCoordinates,
  ChartSeriesType
} from '../../types/chartTypes'
import type { ChartData } from './ChartData'
import type { ChartProps } from './props'

/**
 * Enriches normalized chart series with transformed coordinates and lookup helpers.
 *
 * Преобразует нормализованные серии графика в координаты и предоставляет методы поиска.
 */
export class ChartSeries {
  /**
   * Constructor for ChartSeries.
   *
   * Конструктор для ChartSeries.
   * @param props component properties / свойства компонента
   * @param data lazy getter for ChartData / ленивый геттер для ChartData
   * @param scale lazy getter for ChartScale / ленивый геттер для ChartScale
   */
  constructor(
    protected readonly props: Readonly<ChartProps>,
    protected readonly data: () => ChartData,
    protected readonly scale: () => ChartScale
  ) {}

  /** All series enriched with transformed coordinate points / Все серии с преобразованными координатами */
  readonly list = computedByLanguage<ChartSeriesCoordinates[], ChartSeriesCoordinates[]>(
    () => {
      const scale = this.scale()
      const defaultType: ChartSeriesType = this.props.type ?? 'line'

      return forEach(this.data().list.value, (series) => {
        return {
          ...series,
          resolvedType: series.type ?? defaultType,
          coordinates: scale.toCoordinates(series.data)
        }
      })
    },
    []
  )

  /** Legend entries derived from all series / Элементы легенды, полученные из всех серий */
  readonly legendItems = computed<ChartLegendItem[]>(() => {
    return this.list.value.map(series => ({
      name: series.name,
      label: series.label ?? series.name,
      palette: series.palette,
      type: series.resolvedType
    }))
  })

  /** First non-null point per axis coordinate, indexed on demand / Первая непустая точка по координате оси, индекс строится по запросу */
  private readonly pointsByAxis = computed(() => this.list.value.map((series) => {
    const points = new Map<number, ChartCoordinateItem>()

    for (const point of series.coordinates) {
      if (!point.isNull && !points.has(point.indexByAxis)) {
        points.set(point.indexByAxis, point)
      }
    }

    return { series, points }
  }))

  /**
   * Returns transformed coordinates for a series by name.
   *
   * Возвращает преобразованные координаты серии по имени.
   * @param name series name / имя серии
   * @returns coordinate list / список координат
   */
  getSeriesByName(name: string): ChartCoordinateList {
    return this.list.value.find(series => series.name === name)?.coordinates ?? []
  }

  /**
   * Returns all series matching a given type.
   *
   * Возвращает все серии указанного типа.
   * @param type series type / тип серии
   * @returns matching series list / список подходящих серий
   */
  getSeriesByType(type: ChartSeriesType): ChartSeriesCoordinates[] {
    return this.list.value.filter(series => series.resolvedType === type)
  }

  /**
   * Returns peer points across sibling series sharing the same category coordinate.
   *
   * Возвращает соседние точки серий с одинаковой координатой по оси категорий.
   * @param point reference point / опорная точка
   * @param type optional series type filter / необязательный фильтр по типу серии
   * @returns peer point list / список соседних точек
   */
  getPeerPointsAtAxis(
    point: ChartCoordinateItem,
    type?: ChartSeriesType
  ): ChartPeerPoint[] {
    const result: ChartPeerPoint[] = []

    if (Number.isNaN(point.indexByAxis)) {
      return result
    }

    for (const { series, points } of this.pointsByAxis.value) {
      if (type && series.resolvedType !== type) {
        continue
      }

      const match = points.get(point.indexByAxis)

      if (match) {
        result.push({
          name: series.name,
          value: match.pointByAxis,
          item: match
        })
      }
    }

    return result
  }

  /**
   * Returns index of a series within the complete series list.
   *
   * Возвращает индекс серии в полном списке серий.
   * @param name series name / имя серии
   * @returns zero-based index or -1 / индекс с нуля или -1
   */
  getSeriesPosition(name: string): number {
    return this.list.value.findIndex(series => series.name === name)
  }

  /**
   * Returns index of a series among series sharing the same type.
   *
   * Возвращает индекс серии среди серий того же типа.
   * @param type series type / тип серии
   * @param name series name / имя серии
   * @returns zero-based index or -1 / индекс с нуля или -1
   */
  getSeriesPositionByType(
    type: ChartSeriesType,
    name: string
  ): number {
    return this.getSeriesByType(type).findIndex(series => series.name === name)
  }
}
