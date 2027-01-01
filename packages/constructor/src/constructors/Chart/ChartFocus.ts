import { computed, ref, type Ref } from 'vue'
import { type ConstrEmit, isDomRuntime, isFilled } from '@dxtmisha/functional'

import type { ChartScale } from '../../classes/Chart/ChartScale'
import type {
  ChartCoordinateItem,
  ChartFocusItem,
  ChartPoint2D,
  ChartSeriesCoordinates,
  ChartTooltipItem
} from '../../types/chartTypes'
import type { ChartSeries } from './ChartSeries'
import type { ChartProps } from './props'
import type { ChartEmits } from './types'

/**
 * Manages pointer, touch, DOM element hit-test, and keyboard focus tracking for Chart.
 * The nearest point is searched in data sorted along the category axis.
 *
 * Управляет фокусом по указателю, касанию, DOM-элементам и клавиатуре для Chart.
 * Ближайшая точка ищется в данных, отсортированных по оси категорий.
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

  /** Point selected from the keyboard; coordinates are resolved from current data / Точка, выбранная с клавиатуры; координаты берутся из текущих данных */
  protected readonly keyboardFocus = ref<Pick<ChartFocusItem, 'name' | 'index'> | undefined>()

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

  /** Point indexes of every series sorted along the category axis, rebuilt only when data changes / Индексы точек каждой серии, отсортированные по оси категорий, пересобираются только при изменении данных */
  protected readonly sortedSeries = computed(() => {
    const key = this.getPrimaryKey()

    return this.series().list.value.map(entry => ({
      entry,
      order: [...entry.coordinates.keys()]
        .filter(index => Number.isFinite(entry.coordinates[index][key]))
        .sort((first, second) => entry.coordinates[first][key] - entry.coordinates[second][key])
    }))
  })

  /** First point index of every category value per series, used by element focus / Первый индекс точки для каждого значения категории по сериям, для фокуса по элементу */
  protected readonly indicesByValue = computed(() => {
    const series = new Map<string, { entry: ChartSeriesCoordinates, indices: Map<string, number> }>()

    for (const entry of this.series().list.value) {
      if (series.has(entry.name)) {
        continue
      }

      const indices = new Map<string, number>()

      entry.coordinates.forEach((point, index) => {
        const value = String(point.valueByAxis)

        if (!indices.has(value)) {
          indices.set(value, index)
        }
      })

      series.set(entry.name, { entry, indices })
    }

    return series
  })

  /** Active focused point item / Активная сфокусированная точка данных */
  readonly focus = computed<ChartFocusItem | undefined>(() => {
    if (this.props.disabled) {
      return undefined
    }

    if (this.keyboardFocus.value) {
      return this.resolveFocusFromKeyboard(this.keyboardFocus.value)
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

    return this.findNearest(pointerX, pointerY)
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

    let positionX = active.x
    let positionY = active.y

    if (this.props.groupTooltip) {
      const isAxisX = scale.direction === 'x'
      const points = this.getPointsAt(isAxisX ? positionX : positionY)

      if (scale.isStacked()) {
        let sum = 0

        for (const point of points) {
          sum += isAxisX ? scale.height - point.valueY : point.valueX
        }

        if (isAxisX) {
          positionY = scale.height - sum
        } else {
          positionX = sum
        }
      } else {
        for (const point of points) {
          if (isAxisX && point.valueY < positionY) {
            positionY = point.valueY
          } else if (!isAxisX && point.valueX > positionX) {
            positionX = point.valueX
          }
        }
      }
    }

    const unit = this.getUnitSize(
      isDomRuntime() ? this.canvasElement.value?.getBoundingClientRect() : undefined
    )

    return {
      x: positionX * unit.x,
      y: positionY * unit.y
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

    const series = this.sortedSeries.value.find(item => item.entry.name === name)

    if (!series) {
      return undefined
    }

    const { entry, order } = series
    const key = this.getPrimaryKey()
    const value = key === 'valueX' ? active.x : active.y

    for (let position = this.findPosition(entry.coordinates, order, value); position < order.length; position++) {
      const index = order[position]
      const point = entry.coordinates[index]

      if (point[key] !== value) {
        break
      }

      if (!point.isNull) {
        return index
      }
    }

    return undefined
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
    const validIndices = this.getValidIndices(activeSeries.coordinates)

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
      case 'ArrowDown':
      case 'ArrowUp': {
        const step = event.key === 'ArrowDown' ? 1 : -1
        // Without a focused point the arrows enter from the first or the last series.
        nextSeriesIndex = current
          ? (currentSeriesIndex + step + list.length) % list.length
          : (step > 0 ? 0 : list.length - 1)
        const nextValid = this.getValidIndices(list[nextSeriesIndex].coordinates)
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
        index: nextPointIndex
      }
      this.emitIfChanged()
    }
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

    const unit = this.getUnitSize(rectangle)

    this.keyboardFocus.value = undefined
    this.pointerX.value = (clientX - rectangle.left) / unit.x
    this.pointerY.value = (clientY - rectangle.top) / unit.y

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
   * Returns points of all series lying exactly at the category axis position, in series and data order.
   *
   * Возвращает точки всех серий, лежащие точно на позиции оси категорий, в порядке серий и данных.
   * @param value category axis coordinate / координата по оси категорий
   * @returns matching points / подходящие точки
   */
  protected getPointsAt(value: number): ChartCoordinateItem[] {
    const key = this.getPrimaryKey()
    const points: ChartCoordinateItem[] = []

    for (const { entry, order } of this.sortedSeries.value) {
      for (let position = this.findPosition(entry.coordinates, order, value); position < order.length; position++) {
        const point = entry.coordinates[order[position]]

        if (point[key] !== value) {
          break
        }

        points.push(point)
      }
    }

    return points
  }

  /**
   * Returns the coordinate that runs along the category axis.
   *
   * Возвращает координату, идущую вдоль оси категорий.
   * @returns coordinate name / название координаты
   */
  protected getPrimaryKey(): 'valueX' | 'valueY' {
    return this.scale().direction === 'x' ? 'valueX' : 'valueY'
  }

  /**
   * Returns the size of one viewBox unit in CSS pixels. The canvas may be stretched
   * to a size other than the `width` and `height` props, so its real size comes first
   * and `resolution` is used only while the canvas has no layout.
   *
   * Возвращает размер одной единицы viewBox в пикселях CSS. Область графика может быть
   * растянута до размера, отличного от свойств `width` и `height`, поэтому сначала берётся
   * её реальный размер, а `resolution` используется только пока разметка не рассчитана.
   * @param rectangle canvas rectangle / прямоугольник области графика
   * @returns unit size by axis / размер единицы по осям
   */
  protected getUnitSize(rectangle?: DOMRect): ChartPoint2D {
    const { width, height, resolution } = this.scale()

    return {
      x: rectangle?.width && width ? rectangle.width / width : resolution,
      y: rectangle?.height && height ? rectangle.height / height : resolution
    }
  }

  /**
   * Returns indexes of the points that can receive focus.
   *
   * Возвращает индексы точек, которые могут получить фокус.
   * @param coordinates series points / точки серии
   * @returns indexes of non-null points / индексы непустых точек
   */
  protected getValidIndices(coordinates: readonly ChartCoordinateItem[]): number[] {
    return coordinates
      .map((point, index) => (point.isNull ? -1 : index))
      .filter(index => index >= 0)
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

  /**
   * Finds the nearest point. Only points close enough along the category axis are compared;
   * on equal distances the earlier series and then the earlier point win.
   *
   * Находит ближайшую точку. Сравниваются только точки, достаточно близкие по оси категорий;
   * при равных расстояниях побеждает более ранняя серия, затем более ранняя точка.
   * @param pointerX pointer X coordinate / координата X указателя
   * @param pointerY pointer Y coordinate / координата Y указателя
   * @returns nearest focus item or undefined / ближайший элемент фокуса или undefined
   */
  protected findNearest(
    pointerX: number,
    pointerY: number
  ): ChartFocusItem | undefined {
    const key = this.getPrimaryKey()
    const pointer = key === 'valueX' ? pointerX : pointerY
    let nearest: ChartFocusItem | undefined
    let nearestSeries = 0
    let minDistance = Number.POSITIVE_INFINITY

    this.sortedSeries.value.forEach(({
      entry,
      order
    }, seriesIndex) => {
      const coordinates = entry.coordinates
      const start = this.findPosition(coordinates, order, pointer)

      for (const step of [1, -1]) {
        for (let position = step > 0 ? start : start - 1; position >= 0 && position < order.length; position += step) {
          const index = order[position]
          const point = coordinates[index]
          const primaryDistance = point[key] - pointer

          if (primaryDistance * primaryDistance > minDistance) {
            break
          }

          if (point.isNull) {
            continue
          }

          const distanceX = point.valueX - pointerX
          const distanceY = point.valueY - pointerY
          const distance = distanceX * distanceX + distanceY * distanceY

          if (
            distance < minDistance
            || (
              distance === minDistance
              && nearest
              && seriesIndex === nearestSeries
              && index < nearest.index
            )
          ) {
            nearest = {
              name: entry.name,
              x: point.valueX,
              y: point.valueY,
              index
            }
            nearestSeries = seriesIndex
            minDistance = distance
          }
        }
      }
    })

    return nearest
  }

  /**
   * Finds the first position in the sorted order whose coordinate is not less than the value.
   *
   * Находит первую позицию в отсортированном порядке, координата которой не меньше значения.
   * @param coordinates series points / точки серии
   * @param order sorted point indexes / отсортированные индексы точек
   * @param value searched coordinate / искомая координата
   * @returns position in the order / позиция в порядке
   */
  protected findPosition(
    coordinates: readonly ChartCoordinateItem[],
    order: readonly number[],
    value: number
  ): number {
    const key = this.getPrimaryKey()
    let start = 0
    let end = order.length

    while (start < end) {
      const middle = (start + end) >> 1

      if (coordinates[order[middle]][key] < value) {
        start = middle + 1
      } else {
        end = middle
      }
    }

    return start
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
    const series = this.indicesByValue.value.get(seriesName)
    const index = series?.indices.get(element.dataset.chartValue ?? '')

    if (!series || index === undefined) {
      return undefined
    }

    const point = series.entry.coordinates[index]

    return {
      name: seriesName,
      x: point.valueX,
      y: point.valueY,
      index
    }
  }

  /**
   * Resolves the keyboard selection against current data, so it follows data and size changes.
   *
   * Разрешает выбор с клавиатуры по текущим данным, чтобы он следовал за изменениями данных и размера.
   * @param selected selected series name and point index / имя выбранной серии и индекс точки
   * @returns focus item or undefined if the point no longer exists / элемент фокуса или undefined, если точки больше нет
   */
  protected resolveFocusFromKeyboard({
    name,
    index
  }: Pick<ChartFocusItem, 'name' | 'index'>): ChartFocusItem | undefined {
    const point = this.series().list.value.find(series => series.name === name)?.coordinates[index]

    if (!point || point.isNull) {
      return undefined
    }

    return {
      name,
      x: point.valueX,
      y: point.valueY,
      index
    }
  }
}
