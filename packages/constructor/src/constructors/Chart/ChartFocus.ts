import { computed, ref, type Ref } from 'vue'
import { type ConstrEmit, isDomRuntime, isFilled } from '@dxtmisha/functional'

import type { ChartScale } from '../../classes/Chart/ChartScale'
import type {
  ChartFocusItem,
  ChartPoint2D,
  ChartTooltipItem
} from '../../types/chartTypes'
import type { ChartSeries } from './ChartSeries'
import type { ChartProps } from './props'
import type { ChartEmits } from './types'

/**
 * Manages pointer, touch, DOM element hit-test, and keyboard focus tracking for Chart.
 * Fixes coordinate typo (`x >= 0 && y >= 0`) and touch viewport coordinate extraction (`clientX`/`clientY`).
 *
 * Управляет фокусом по указателю, касанию, DOM-элементам и клавиатуре для Chart.
 * Исправляет проверку границ (`x >= 0 && y >= 0`) и координаты касания (`clientX`/`clientY`).
 */
export class ChartFocus {
  /** Pointer X position in viewBox coordinates (-1 when inactive) / Координата X указателя в viewBox (-1 когда неактивна) */
  protected readonly pointerX = ref<number>(-1)

  /** Pointer Y position in viewBox coordinates (-1 when inactive) / Координата Y указателя в viewBox (-1 когда неактивна) */
  protected readonly pointerY = ref<number>(-1)

  /** Direct DOM element matched via elementsFromPoint / Прямой DOM-элемент, найденный через elementsFromPoint */
  protected readonly focusedElement = ref<HTMLElement | SVGElement | undefined>()

  /** Whether element hit-testing mode was requested by ChartSeriesBar / Включён ли режим поиска по элементам */
  protected readonly elementModeRequested = ref<boolean>(false)

  /** Explicit keyboard-selected focus item / Явно выбранный элемент фокуса с клавиатуры */
  protected readonly keyboardFocus = ref<ChartFocusItem | undefined>()

  /** Last emitted focus signature to suppress redundant events / Последняя сигнатура фокуса */
  protected lastEmittedKey: string = ''

  /**
   * Constructor for ChartFocus.
   *
   * Конструктор для ChartFocus.
   * @param props component properties / свойства компонента
   * @param canvasElement reference to chart canvas DOM element / ссылка на DOM-элемент области графика
   * @param scale lazy getter for ChartScale / ленивый геттер для ChartScale
   * @param series lazy getter for ChartSeries / ленивый геттер для ChartSeries
   * @param emits optional component event emitter / необязательная функция событий компонента
   */
  constructor(
    protected readonly props: Readonly<ChartProps>,
    protected readonly canvasElement: Ref<HTMLDivElement | undefined>,
    protected readonly scale: () => ChartScale,
    protected readonly series: () => ChartSeries,
    protected readonly emits?: ConstrEmit<ChartEmits>
  ) {}

  /** Active focused point item / Активная сфокусированная точка данных */
  readonly focus = computed<ChartFocusItem | undefined>(() => {
    if (this.props.disabled) {
      return undefined
    }

    if (this.keyboardFocus.value) {
      return this.keyboardFocus.value
    }

    const list = this.series().list.value
    const pointerX = this.pointerX.value
    const pointerY = this.pointerY.value

    if (list.length === 0 || pointerX < 0 || pointerY < 0) {
      return undefined
    }

    if (this.isFocusByElement() && this.focusedElement.value) {
      return this.resolveFocusFromElement(this.focusedElement.value)
    }

    let nearestName = ''
    let nearestX = 0
    let nearestY = 0
    let nearestIndex = 0
    let minDistance = Number.POSITIVE_INFINITY

    for (const entry of list) {
      entry.coordinates.forEach((point, index) => {
        if (point.isNull) {
          return
        }

        const distanceX = point.valueX - pointerX
        const distanceY = point.valueY - pointerY
        const distance = distanceX * distanceX + distanceY * distanceY

        if (distance < minDistance) {
          nearestName = entry.name
          nearestX = point.valueX
          nearestY = point.valueY
          nearestIndex = index
          minDistance = distance
        }
      })
    }

    if (!Number.isFinite(minDistance)) {
      return undefined
    }

    return {
      name: nearestName,
      x: nearestX,
      y: nearestY,
      index: nearestIndex
    }
  })

  /** Tooltip anchor coordinates in CSS pixels relative to canvas / Координаты подсказки в пикселях CSS */
  readonly tooltipPosition = computed<ChartPoint2D | undefined>(() => {
    const active = this.focus.value

    if (!active) {
      return undefined
    }

    const scale = this.scale()

    if (this.isFocusByElement() && this.focusedElement.value && isDomRuntime()) {
      const targetRectangle = this.focusedElement.value.getBoundingClientRect()
      const canvasRectangle = this.canvasElement.value?.getBoundingClientRect()

      if (canvasRectangle) {
        return {
          x: (targetRectangle.left - canvasRectangle.left) + (targetRectangle.width / 2),
          y: targetRectangle.top - canvasRectangle.top
        }
      }
    }

    const list = this.series().list.value
    const resolution = scale.resolution
    let positionX = active.x
    let positionY = active.y

    if (this.props.groupTooltip) {
      const isAxisX = scale.direction === 'x'

      if (scale.isStacked()) {
        let sumX = 0
        let sumY = 0

        for (const entry of list) {
          for (const point of entry.coordinates) {
            if (point.valueX === positionX) {
              sumY += scale.height - point.valueY
            }

            if (point.valueY === positionY) {
              sumX += point.valueX
            }
          }
        }

        if (isAxisX) {
          positionY = scale.height - sumY
        } else {
          positionX = sumX
        }
      } else {
        for (const entry of list) {
          for (const point of entry.coordinates) {
            if (isAxisX && point.valueX === positionX && point.valueY < positionY) {
              positionY = point.valueY
            } else if (!isAxisX && point.valueY === positionY && point.valueX > positionX) {
              positionX = point.valueX
            }
          }
        }
      }
    }

    return {
      x: positionX * resolution,
      y: positionY * resolution
    }
  })

  /** Tooltip entries corresponding to the active focus point / Элементы подсказки для текущей точки фокуса */
  readonly tooltipItems = computed<ChartTooltipItem[]>(() => {
    const active = this.focus.value

    if (!active) {
      return []
    }

    const list = this.series().list.value
    const items: ChartTooltipItem[] = []

    for (const entry of list) {
      const pointIndex = this.getFocusIndex(entry.name)

      if (pointIndex === undefined) {
        continue
      }

      const point = entry.coordinates[pointIndex]

      if (!point || point.isNull) {
        continue
      }

      items.push({
        name: entry.name,
        label: point.labelByAxis,
        seriesLabel: entry.label,
        palette: point.palette ?? entry.palette
      })
    }

    return items
  })

  /**
   * Checks whether element-based focus hit-testing is active.
   *
   * Проверяет, активен ли поиск фокуса по DOM-элементам.
   * @returns true if element focus mode is active / true, если активен режим фокуса по элементам
   */
  isFocusByElement(): boolean {
    return this.elementModeRequested.value && !this.props.groupTooltip
  }

  /**
   * Returns focused point index for a named series.
   *
   * Возвращает индекс точки фокуса для серии с указанным именем.
   * @param name series name / имя серии
   * @returns point index or undefined / индекс точки или undefined
   */
  getFocusIndex(name: string): number | undefined {
    const active = this.focus.value

    if (!active) {
      return undefined
    }

    if (active.name === name) {
      return active.index
    }

    if (!this.props.groupTooltip) {
      return undefined
    }

    const entry = this.series().list.value.find(series => series.name === name)

    if (!entry) {
      return undefined
    }

    const isAxisX = this.scale().direction === 'x'
    const matchedIndex = entry.coordinates.findIndex(
      point => !point.isNull && (isAxisX ? point.valueX === active.x : point.valueY === active.y)
    )

    return matchedIndex > -1 ? matchedIndex : undefined
  }

  /**
   * Enables DOM element hit-testing focus mode (used by ChartSeriesBar).
   *
   * Включает режим поиска фокуса по DOM-элементам.
   */
  activateFocusByElement(): void {
    this.elementModeRequested.value = true
  }

  /**
   * Clears pointer, element, and keyboard focus state.
   *
   * Сбрасывает состояние фокуса указателя, элемента и клавиатуры.
   */
  readonly clearFocus = (): void => {
    this.pointerX.value = -1
    this.pointerY.value = -1
    this.focusedElement.value = undefined
    this.keyboardFocus.value = undefined
    this.emitIfChanged()
  }

  /**
   * Handles mouse or touch movement over the chart canvas.
   * Uses `clientX`/`clientY` for both mouse and touch events to stay aligned with `getBoundingClientRect()`.
   *
   * Обрабатывает движение указателя или касания по области графика.
   * Использует `clientX`/`clientY` для мыши и касаний для совпадения с `getBoundingClientRect()`.
   * @param event mouse or touch event / событие мыши или касания
   */
  readonly onPointerMove = (event: MouseEvent | TouchEvent): void => {
    if (this.props.disabled || !isDomRuntime() || !this.canvasElement.value) {
      return
    }

    const rectangle = this.canvasElement.value.getBoundingClientRect()
    let clientX: number | undefined
    let clientY: number | undefined

    if ('changedTouches' in event && event.changedTouches.length > 0) {
      clientX = event.changedTouches[0].clientX
      clientY = event.changedTouches[0].clientY
    } else if ('clientX' in event) {
      clientX = event.clientX
      clientY = event.clientY
    }

    if (clientX === undefined || clientY === undefined) {
      return
    }

    const resolution = this.scale().resolution

    this.keyboardFocus.value = undefined
    this.pointerX.value = (clientX - rectangle.left) / resolution
    this.pointerY.value = (clientY - rectangle.top) / resolution

    this.updateElementAtPoint(clientX, clientY)
    this.emitIfChanged()
  }

  /**
   * Emits the `select` event for the currently focused or clicked data point/bar.
   *
   * Генерирует событие `select` для текущей сфокусированной или нажатой точки/столбца.
   * @param event optional pointer click event / необязательное событие клика
   */
  readonly onSelect = (event?: MouseEvent): void => {
    if (this.props.disabled) {
      return
    }

    if (event) {
      this.onPointerMove(event)
    }

    const active = this.focus.value

    if (active) {
      this.emits?.('select', active)
    }
  }

  /**
   * Handles keyboard navigation across data points inside the focused chart canvas.
   *
   * Обрабатывает навигацию с клавиатуры по точкам данных внутри области графика.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (this.props.disabled) {
      return
    }

    if (event.key === 'Escape') {
      if (this.focus.value) {
        event.preventDefault()
        this.clearFocus()
      }

      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      if (this.focus.value) {
        event.preventDefault()
        this.onSelect()
      }

      return
    }

    const list = this.series().list.value.filter(entry => entry.coordinates.some(point => !point.isNull))

    if (list.length === 0) {
      return
    }

    const current = this.focus.value
    const currentSeriesIndex = current
      ? Math.max(0, list.findIndex(entry => entry.name === current.name))
      : 0
    const activeSeries = list[currentSeriesIndex]
    const validIndices = activeSeries.coordinates
      .map((point, index) => (point.isNull ? -1 : index))
      .filter(index => index >= 0)

    if (validIndices.length === 0) {
      return
    }

    const currentValidPosition = current
      ? Math.max(0, validIndices.indexOf(current.index))
      : 0
    let nextSeriesIndex = currentSeriesIndex
    let nextPointIndex = current?.index ?? validIndices[0]

    switch (event.key) {
      case 'ArrowRight':
        nextPointIndex = current
          ? validIndices[Math.min(validIndices.length - 1, currentValidPosition + 1)]
          : validIndices[0]
        break
      case 'ArrowLeft':
        nextPointIndex = current
          ? validIndices[Math.max(0, currentValidPosition - 1)]
          : validIndices[validIndices.length - 1]
        break
      case 'ArrowDown': {
        nextSeriesIndex = (currentSeriesIndex + 1) % list.length
        const nextValid = list[nextSeriesIndex].coordinates
          .map((point, index) => (point.isNull ? -1 : index))
          .filter(index => index >= 0)
        nextPointIndex = nextValid.includes(nextPointIndex)
          ? nextPointIndex
          : (nextValid[Math.min(currentValidPosition, nextValid.length - 1)] ?? 0)
        break
      }
      case 'ArrowUp': {
        nextSeriesIndex = (currentSeriesIndex - 1 + list.length) % list.length
        const nextValid = list[nextSeriesIndex].coordinates
          .map((point, index) => (point.isNull ? -1 : index))
          .filter(index => index >= 0)
        nextPointIndex = nextValid.includes(nextPointIndex)
          ? nextPointIndex
          : (nextValid[Math.min(currentValidPosition, nextValid.length - 1)] ?? 0)
        break
      }
      case 'Home':
        nextPointIndex = validIndices[0]
        break
      case 'End':
        nextPointIndex = validIndices[validIndices.length - 1]
        break
      default:
        return
    }

    event.preventDefault()

    const targetSeries = list[nextSeriesIndex]
    const targetPoint = targetSeries.coordinates[nextPointIndex]

    if (targetPoint) {
      this.focusedElement.value = undefined
      this.keyboardFocus.value = {
        name: targetSeries.name,
        x: targetPoint.valueX,
        y: targetPoint.valueY,
        index: nextPointIndex
      }
      this.emitIfChanged()
    }
  }

  /**
   * Resolves a ChartFocusItem from a DOM element bearing `data-chart-focus`.
   *
   * Определяет ChartFocusItem из DOM-элемента с атрибутом `data-chart-focus`.
   * @param element matched DOM element / найденный DOM-элемент
   * @returns resolved focus item or undefined / найденный элемент фокуса или undefined
   */
  protected resolveFocusFromElement(element: HTMLElement | SVGElement): ChartFocusItem | undefined {
    const seriesName = element.dataset.chartFocus ?? ''
    const entry = this.series().list.value.find(series => series.name === seriesName)

    if (!entry) {
      return undefined
    }

    const index = entry.coordinates.findIndex(
      point => String(point.valueByAxis) === element.dataset.chartValue
    )

    if (index < 0) {
      return undefined
    }

    const point = entry.coordinates[index]

    return {
      name: seriesName,
      x: point.valueX,
      y: point.valueY,
      index
    }
  }

  /**
   * Updates focusedElement using `document.elementsFromPoint` when in DOM runtime.
   *
   * Обновляет focusedElement через `document.elementsFromPoint` в браузерной среде.
   * @param clientX viewport X coordinate / координата X окна
   * @param clientY viewport Y coordinate / координата Y окна
   */
  protected updateElementAtPoint(
    clientX: number,
    clientY: number
  ): void {
    if (!this.isFocusByElement() || !isDomRuntime() || typeof document.elementsFromPoint !== 'function') {
      return
    }

    const candidates = document.elementsFromPoint(clientX, clientY)

    this.focusedElement.value = undefined

    for (const candidate of candidates) {
      if ((candidate instanceof HTMLElement || candidate instanceof SVGElement) && isFilled(candidate.dataset.chartFocus)) {
        this.focusedElement.value = candidate
        return
      }
    }
  }

  /**
   * Emits the focusChange event only when the active focus item changes.
   *
   * Вызывает событие focusChange только при изменении активного элемента фокуса.
   */
  protected emitIfChanged(): void {
    const active = this.focus.value
    const signature = active ? `${active.name}:${active.index}:${active.x}:${active.y}` : ''

    if (signature !== this.lastEmittedKey) {
      this.lastEmittedKey = signature
      this.emits?.('focusChange', active)
    }
  }
}
