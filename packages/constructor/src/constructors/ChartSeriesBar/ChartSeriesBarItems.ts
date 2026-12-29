import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type {
  ChartCoordinateItem,
  ChartCoordinateList,
  ChartPeerPoint
} from '../../types/chartTypes'
import type { ChartSeriesBarItem, ChartSeriesBarList } from './basicTypes'
import type { ChartSeriesBarProps } from './props'

/**
 * Calculates bar item coordinates, dimensions, grouping offsets, cumulative sums, and focus state.
 * Fixes horizontal (`direction === 'y'`) bar geometry for positive, negative, and range values.
 *
 * Вычисляет координаты, размеры, группировку, накопление и фокус элементов столбчатой диаграммы.
 * Корректно рассчитывает горизонтальные (`direction === 'y'`) столбцы для положительных, отрицательных и диапазонных значений.
 */
export class ChartSeriesBarItems {
  /**
   * Constructor for ChartSeriesBarItems.
   *
   * Конструктор для ChartSeriesBarItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBarProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Transformed coordinate points from explicit data prop or parent context series / Преобразованные точки координат */
  readonly points = computedByLanguage<ChartCoordinateList, ChartCoordinateList>(
    () => {
      const context = this.context()

      if (this.props.data !== undefined) {
        return context.toCoordinates(this.props.data)
      }

      return context.getSeriesByName(this.props.name ?? 'bar')
    },
    []
  )

  /** Computed list of bar geometry objects / Вычисляемый список геометрии столбцов */
  readonly items = computed<ChartSeriesBarList>(() => {
    const list = this.points.value

    if (list.length === 0) {
      return []
    }

    const context = this.context()
    const zeroCoordinate = context.toCoordinateItem({ x: 0, y: 0 })
    const peerSeriesCount = context.getSeriesByType('bar').length
    const isOverlaid = Boolean(this.props.overlaid) && peerSeriesCount > 1
    const isStacked = context.isStacked()
    const activeFocusIndex = this.focusIndex
    const result: ChartSeriesBarList = []

    list.forEach((point, index) => {
      if (point.isNull) {
        return
      }

      const bar = this.createBasicBar(
        point,
        zeroCoordinate,
        index,
        activeFocusIndex === index
      )

      if (isOverlaid) {
        const peerPoints = context.getPeerPointsAtAxis(point, 'bar')

        if (isStacked) {
          this.applyCumulativeStack(peerPoints, bar)
        } else {
          this.applyOverlayGroup(peerPoints, bar)
        }
      }

      result.push(bar)
    })

    return result
  })

  /**
   * Active focus index resolved from prop override or injected context.
   *
   * Индекс активного фокуса.
   * @returns focus index or undefined / индекс фокуса или undefined
   */
  get focusIndex(): number | undefined {
    return this.props.focusIndex ?? this.context().getFocusIndex(this.props.name ?? 'bar')
  }

  /**
   * Total count of bar series sharing the chart.
   *
   * Общее количество столбчатых серий.
   * @returns bar series count / количество столбчатых серий
   */
  get seriesCount(): number {
    const count = this.context().getSeriesByType('bar').length

    return count > 0 ? count : 1
  }

  /**
   * Position index of this series among bar series.
   *
   * Позиция этой серии среди столбчатых серий.
   * @returns series position index / индекс позиции серии
   */
  get seriesPosition(): number {
    const position = this.context().getSeriesPositionByType('bar', this.props.name ?? 'bar')

    return position >= 0 ? position : 0
  }

  /**
   * Approximate slot count along category axis derived from minimum positive step between unique coordinates.
   *
   * Количество слотов вдоль оси категорий, вычисленное по минимальному положительному шагу между уникальными координатами.
   * @returns slot count / количество слотов
   */
  get slotCount(): number {
    const context = this.context()
    const isAxisX = context.getDirection() === 'x'
    const minBound = isAxisX ? context.getMinX() : context.getMinY()
    const maxBound = isAxisX ? context.getMaxX() : context.getMaxY()
    const uniqueValues = Array.from(
      new Set(
        this.points.value
          .filter(point => !point.isNull)
          .map(point => (isAxisX ? point.pointX : point.pointY))
          .filter(value => Number.isFinite(value))
      )
    ).sort((first, second) => first - second)

    if (uniqueValues.length <= 1) {
      return 1
    }

    let minStep = Number.POSITIVE_INFINITY

    for (let index = 1; index < uniqueValues.length; index++) {
      const step = uniqueValues[index] - uniqueValues[index - 1]

      if (step > 0 && step < minStep) {
        minStep = step
      }
    }

    const span = Math.max(0, maxBound - minBound)
    const slots = Number.isFinite(minStep) && minStep > 0
      ? Math.round(span / minStep) + 1
      : uniqueValues.length

    return Math.max(slots, uniqueValues.length, 1)
  }

  /**
   * Checks whether the resolved SVG viewport has positive dimensions suitable for a viewBox attribute.
   *
   * Проверяет, имеет ли вычисленная область SVG положительные размеры для атрибута viewBox.
   * @returns true when width and height are greater than zero / true, если ширина и высота больше нуля
   */
  hasViewBox(): boolean {
    const context = this.context()

    return context.getWidth() > 0 && context.getHeight() > 0
  }

  /**
   * Computes basic bar geometry before grouping or cumulative adjustments.
   *
   * Вычисляет базовую геометрию столбца до группировки и накопления.
   * @param item transformed data point / преобразованная точка данных
   * @param zeroCoordinate transformed origin point (0, 0) / преобразованная точка начала координат (0, 0)
   * @param index point index / индекс точки
   * @param isFocus whether bar is focused / находится ли столбец в фокусе
   * @returns computed bar item / вычисленный элемент столбца
   */
  protected createBasicBar(
    item: ChartCoordinateItem,
    zeroCoordinate: ChartCoordinateItem,
    index: number,
    isFocus: boolean
  ): ChartSeriesBarItem {
    const context = this.context()
    const isAxisX = context.getDirection() === 'x'
    const minByAxis = context.getMinByAxis()

    let positionX: number = item.percentNumberX
    let positionY: number = item.percentNumberY
    let size: number

    if (isAxisX) {
      const baselineY = minByAxis < 0 ? zeroCoordinate.percentNumberY : 100

      if (item.isMinMax) {
        positionY = Math.min(item.percentNumberY, item.percentNumberMinY)
        size = Math.abs(item.percentNumberMinY - item.percentNumberY)
      } else if (item.isNegative) {
        positionY = baselineY
        size = Math.abs(item.percentNumberY - baselineY)
      } else {
        positionY = item.percentNumberY
        size = Math.abs(baselineY - item.percentNumberY)
      }
    } else {
      const baselineX = minByAxis < 0 ? zeroCoordinate.percentNumberX : 0

      if (item.isMinMax) {
        positionX = Math.min(item.percentNumberX, item.percentNumberMinX)
        size = Math.abs(item.percentNumberX - item.percentNumberMinX)
      } else if (item.isNegative) {
        positionX = item.percentNumberX
        size = Math.abs(baselineX - item.percentNumberX)
      } else {
        positionX = baselineX
        size = Math.abs(item.percentNumberX - baselineX)
      }
    }

    const seriesName = this.props.name ?? 'bar'

    return {
      name: seriesName,
      id: `${seriesName}-${item.valueX}:${item.valueY}:${index}`,
      item,
      x: `${positionX}%`,
      y: `${positionY}%`,
      value: item.pointByAxis,
      size: `${Math.max(0, size)}%`,
      sizeNumber: Math.max(0, size),
      clip: 0,
      isStart: true,
      isEnd: true,
      isMinMax: item.isMinMax,
      isNegative: item.isNegative,
      isFocus
    }
  }

  /**
   * Adjusts bar size and clipping inset for overlapping grouped bars at the same category coordinate.
   *
   * Корректирует размер и отступ обрезки для наложенных сгруппированных столбцов.
   * @param peerPoints sibling points sharing the category coordinate / соседние точки с той же координатой категории
   * @param bar bar item mutated in place / изменяемый элемент столбца
   */
  protected applyOverlayGroup(
    peerPoints: ChartPeerPoint[],
    bar: ChartSeriesBarItem
  ): void {
    const isAxisX = this.context().getDirection() === 'x'
    let maximumLower = Number.NEGATIVE_INFINITY
    let lowerCount = 0

    bar.isStart = false
    bar.isEnd = false

    for (const peer of peerPoints) {
      if (peer.name === (this.props.name ?? 'bar')) {
        continue
      }

      if (peer.value <= bar.value) {
        lowerCount += 1

        if (peer.value > maximumLower) {
          const difference = isAxisX
            ? peer.item.percentNumberByAxis - bar.item.percentNumberByAxis
            : bar.item.percentNumberByAxis - peer.item.percentNumberByAxis

          maximumLower = peer.value
          bar.sizeNumber = Math.max(0, difference)
          bar.size = `${bar.sizeNumber}%`
        }
      } else {
        const difference = isAxisX
          ? bar.item.valueByAxis - peer.item.valueByAxis
          : peer.item.valueByAxis - bar.item.valueByAxis

        if (bar.clip < difference) {
          bar.clip = difference
        }
      }
    }

    if (lowerCount === peerPoints.length - 1) {
      bar.isStart = true
    } else if (maximumLower === Number.NEGATIVE_INFINITY) {
      bar.isEnd = true
    }
  }

  /**
   * Shifts bar position and clipping inset for cumulative stacked bars.
   *
   * Сдвигает позицию и обрезку столбца для накопительного суммирования.
   * @param peerPoints sibling points sharing the category coordinate / соседние точки с той же координатой категории
   * @param bar bar item mutated in place / изменяемый элемент столбца
   */
  protected applyCumulativeStack(
    peerPoints: ChartPeerPoint[],
    bar: ChartSeriesBarItem
  ): void {
    const isAxisX = this.context().getDirection() === 'x'
    const position = this.context().getSeriesPosition(this.props.name ?? 'bar')
    let accumulated = 0
    let passedCurrent = false

    bar.isStart = position === peerPoints.length - 1
    bar.isEnd = position === 0

    for (const peer of peerPoints) {
      if (peer.name === (this.props.name ?? 'bar')) {
        passedCurrent = true
        continue
      }

      const contribution = isAxisX
        ? 100 - peer.item.percentNumberByAxis
        : peer.item.percentNumberByAxis

      if (passedCurrent) {
        bar.clip += contribution
      } else {
        accumulated += contribution
      }
    }

    if (isAxisX) {
      bar.y = `${bar.item.percentNumberY - accumulated}%`
    } else {
      bar.x = `${accumulated}%`
    }
  }
}
