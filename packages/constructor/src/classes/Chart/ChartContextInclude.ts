import { getCurrentInstance, getCurrentScope, inject, onScopeDispose } from 'vue'
import { isNumber } from '@dxtmisha/functional-basic'
import type { ConstrClassObject } from '@dxtmisha/functional'

import { ChartDownsample } from './ChartDownsample'
import { ChartMath } from './ChartMath'
import { ChartScale } from './ChartScale'

import {
  CHART_CONTEXT_KEY,
  type ChartAxisDirection,
  type ChartContext,
  type ChartCoordinateInput,
  type ChartCoordinateItem,
  type ChartCoordinateList,
  type ChartFocusItem,
  type ChartGridLineList,
  type ChartLegendItem,
  type ChartLineStyle,
  type ChartPeerPoint,
  type ChartPoint2D,
  type ChartScalePropsInclude,
  type ChartSeriesCoordinates,
  type ChartSeriesList,
  type ChartSeriesRegistration,
  type ChartSeriesType,
  type ChartTickItem,
  type ChartTooltipItem,
  type ChartVisibilityAxis,
  type ChartVisibilityMode
} from '../../types/chartTypes'

/** Additional optional chart display overrides accepted by ChartContextInclude / Дополнительные необязательные переопределения отображения для ChartContextInclude */
export type ChartContextProps = ChartScalePropsInclude & {
  /** Grid line visibility override / Переопределение видимости линий сетки */
  gridVisibility?: ChartVisibilityAxis
  /** Lower baseline border visibility override / Переопределение видимости нижней линии */
  showBaseline?: boolean
  /** Grid line style override / Переопределение стиля линий сетки */
  gridLineStyle?: ChartLineStyle
  /** Line stroke style override / Переопределение стиля начертания линии */
  lineStyle?: ChartLineStyle
  /** Disabled state override / Переопределение отключённого состояния */
  disabled?: boolean
  /** Show tooltip override / Переопределение показа подсказки */
  showTooltip?: boolean
  /** Compact mode override / Переопределение компактного режима */
  compact?: boolean
  /** Dense point threshold override / Переопределение порога плотности точек */
  denseThreshold?: number
  /** Point visibility override / Переопределение видимости точек */
  pointVisibility?: ChartVisibilityMode
  /** Label visibility override / Переопределение видимости подписей */
  labelVisibility?: ChartVisibilityMode
}

/** Options controlling fallback series data and registration behavior / Параметры резервных данных и регистрации серий */
export type ChartContextOptions = {
  /** Getter returning local series list for standalone auto-scaling / Геттер локального списка серий для автономного автомасштабирования */
  getSeriesList?: () => ChartSeriesList
  /** Optional injected context override for unit testing / Необязательный внешний контекст для юнит-тестов */
  contextOverride?: ChartContext
}

/**
 * Unified resolver that reads chart parameters with strict precedence:
 * explicit prop (`!== undefined`) > injected parent `ChartContext` > local `ChartScale` fallback.
 *
 * Единый класс-резолвер параметров графика со строгим приоритетом:
 * явный проп (`!== undefined`) > инжектированный родительский `ChartContext` > локальный резервный `ChartScale`.
 */
export class ChartContextInclude {
  /**
   * Builds design-agnostic palette CSS classes for a chart element.
   *
   * Формирует независимые от дизайн-системы CSS-классы палитры для элемента графика.
   * @param design design system prefix / префикс дизайн-системы
   * @param palette palette name / название палитры
   * @returns palette class map / карта классов палитры
   */
  static getPaletteClasses(
    design: string,
    palette?: string
  ): ConstrClassObject {
    if (!palette) {
      return {}
    }

    return {
      [`${design}-palette`]: true,
      [`${design}-palette--${palette}`]: true
    }
  }

  /** Injected ancestor chart context (when rendered inside Chart) / Инжектированный родительский контекст графика (внутри Chart) */
  protected readonly injected?: ChartContext

  /** Registered series name for automatic disposal / Имя зарегистрированной серии для автоматической отписки */
  protected registeredSeriesName?: string

  /** Whether onScopeDispose cleanup has already been registered for the current scope / Зарегистрирована ли очистка onScopeDispose для текущей области видимости */
  private hasScopeDispose: boolean = false

  /** Lazily instantiated local fallback scale / Лениво создаваемый локальный резервный масштаб */
  private localScaleInstance?: ChartScale

  /** Lazily instantiated downsampling engine (created only when `maxPoints >= 2`) / Лениво создаваемый движок прореживания */
  private downsampleInstance?: ChartDownsample

  /**
   * Constructor for ChartContextInclude.
   * Captures ancestor Chart context synchronously during Vue setup via `inject`.
   *
   * Конструктор для ChartContextInclude.
   * Синхронно захватывает контекст родительского Chart во время Vue setup через `inject`.
   * @param props component properties getter or readonly object / геттер или объект свойств компонента
   * @param options optional fallback series getter and test override / необязательный геттер резервных серий и тестовый контекст
   */
  constructor(
    protected readonly props: () => Readonly<ChartContextProps>,
    protected readonly options: ChartContextOptions = {}
  ) {
    if (options.contextOverride) {
      this.injected = options.contextOverride
    } else if (getCurrentInstance()) {
      this.injected = inject<ChartContext | undefined>(CHART_CONTEXT_KEY, undefined)
    }
  }

  /**
   * Checks whether the lower baseline border should be displayed.
   *
   * Проверяет, должна ли отображаться нижняя базовая линия.
   * @returns true if visible / true, если видима
   */
  isBaseline(): boolean {
    return this.props().showBaseline ?? this.injected?.isBaseline() ?? true
  }

  /**
   * Checks whether compact mode is enabled.
   *
   * Проверяет, включён ли компактный режим.
   * @returns true if compact / true, если компактный
   */
  isCompact(): boolean {
    return this.props().compact ?? this.injected?.isCompact() ?? false
  }

  /**
   * Checks whether chart interactions are disabled.
   *
   * Проверяет, отключены ли взаимодействия с графиком.
   * @returns true if disabled / true, если отключено
   */
  isDisabled(): boolean {
    return this.props().disabled ?? this.injected?.isDisabled() ?? false
  }

  /**
   * Checks whether tooltips are enabled.
   *
   * Проверяет, включены ли всплывающие подсказки.
   * @returns true if tooltips enabled / true, если подсказки включены
   */
  isShowTooltip(): boolean {
    return this.props().showTooltip ?? this.injected?.isShowTooltip() ?? true
  }

  /**
   * Checks whether cumulative stacking mode is active.
   *
   * Проверяет, активен ли накопительный режим суммирования.
   * @returns true if cumulative stacking mode is active / true, если накопительный режим активен
   */
  isStacked(): boolean {
    const properties = this.props()
    const direction = this.getDirection()

    if (direction === 'x' && properties.stackedX !== undefined) {
      return Boolean(properties.stackedX)
    }

    if (direction === 'y' && properties.stackedY !== undefined) {
      return Boolean(properties.stackedY)
    }

    return this.injected?.isStacked() ?? false
  }

  /**
   * Checks whether an ancestor Chart context is available.
   *
   * Проверяет, доступен ли родительский контекст Chart.
   * @returns true if inside Chart provider / true, если компонент находится внутри Chart
   */
  hasContext(): boolean {
    return this.injected !== undefined
  }

  /**
   * Returns the resolved primary axis direction.
   *
   * Возвращает определённое основное направление оси.
   * @returns 'x' or 'y' / 'x' или 'y'
   */
  getDirection(): ChartAxisDirection {
    return this.props().direction ?? this.injected?.getDirection() ?? 'x'
  }

  /**
   * Returns resolved grid line stroke style.
   *
   * Возвращает определённый стиль линий сетки.
   * @returns grid line style / стиль линий сетки
   */
  getGridLineStyle(): ChartLineStyle {
    return this.props().lineStyle ?? this.props().gridLineStyle ?? this.injected?.getGridLineStyle() ?? 'solid'
  }

  /**
   * Returns resolved grid line visibility mode.
   *
   * Возвращает режим видимости линий сетки.
   * @returns visibility mode / режим видимости
   */
  getGridVisibility(): ChartVisibilityAxis {
    return this.props().gridVisibility ?? this.injected?.getGridVisibility() ?? 'all'
  }

  /**
   * Returns resolved SVG scaling resolution.
   *
   * Возвращает множитель разрешения SVG.
   * @returns positive finite resolution / положительный конечный множитель разрешения
   */
  getResolution(): number {
    const explicitResolution = this.props().resolution

    if (explicitResolution !== undefined) {
      return ChartMath.sanitizeResolution(explicitResolution, 1)
    }

    return ChartMath.sanitizeResolution(this.injected?.getResolution(), 1)
  }

  /**
   * Returns resolved canvas width in viewBox units.
   *
   * Возвращает ширину области в единицах viewBox.
   * @returns width in viewBox units / ширина в единицах viewBox
   */
  getWidth(): number {
    const explicitWidth = this.props().width

    if (explicitWidth !== undefined) {
      return Number.isFinite(explicitWidth) && explicitWidth > 0
        ? explicitWidth / this.getResolution()
        : 0
    }

    return this.injected?.getWidth() ?? 0
  }

  /**
   * Returns resolved canvas height in viewBox units.
   *
   * Возвращает высоту области в единицах viewBox.
   * @returns height in viewBox units / высота в единицах viewBox
   */
  getHeight(): number {
    const explicitHeight = this.props().height

    if (explicitHeight !== undefined) {
      return Number.isFinite(explicitHeight) && explicitHeight > 0
        ? explicitHeight / this.getResolution()
        : 0
    }

    return this.injected?.getHeight() ?? 0
  }

  /**
   * Returns resolved SVG viewBox string.
   *
   * Возвращает строку SVG viewBox.
   * @returns viewBox string / строка viewBox
   */
  getViewBox(): string {
    if (this.hasSizeOverride() || !this.injected) {
      return `0 0 ${this.getWidth()} ${this.getHeight()}`
    }

    return this.injected.getViewBox()
  }

  /**
   * Returns resolved horizontal padding percentage per side.
   *
   * Возвращает горизонтальный отступ в процентах на сторону.
   * @returns padding percentage / отступ в процентах
   */
  getPaddingX(): number {
    return this.props().paddingX ?? this.injected?.getPaddingX() ?? 0
  }

  /**
   * Returns resolved extra top padding percentage.
   *
   * Возвращает дополнительный верхний отступ в процентах.
   * @returns top padding percentage / верхний отступ в процентах
   */
  getPaddingTop(): number {
    return this.props().paddingTop ?? this.injected?.getPaddingTop() ?? 0
  }

  /**
   * Returns resolved total vertical padding percentage including top padding.
   *
   * Возвращает общий вертикальный отступ в процентах с учётом верхнего отступа.
   * @returns total vertical padding percentage / общий вертикальный отступ в процентах
   */
  getPaddingY(): number {
    const properties = this.props()

    if (properties.paddingY !== undefined || properties.paddingTop !== undefined) {
      const basePaddingY = properties.paddingY ?? (
        this.injected ? this.injected.getPaddingY() - this.injected.getPaddingTop() : 0
      )

      return basePaddingY + this.getPaddingTop()
    }

    return this.injected?.getPaddingY() ?? 0
  }

  /**
   * Returns combined horizontal padding percentage string.
   *
   * Возвращает строку суммарного горизонтального отступа.
   * @returns CSS percentage string / строка процентов CSS
   */
  getPaddingSizeX(): `${number}%` {
    return `${this.getPaddingX() * 2}%`
  }

  /**
   * Returns combined vertical padding percentage string.
   *
   * Возвращает строку суммарного вертикального отступа.
   * @returns CSS percentage string / строка процентов CSS
   */
  getPaddingSizeY(): `${number}%` {
    const basePaddingY = this.getPaddingY() - this.getPaddingTop()

    return `${this.getPaddingY() + basePaddingY}%`
  }

  /**
   * Returns resolved minimum X-axis bound.
   *
   * Возвращает минимальную границу по оси X.
   * @returns minimum X bound / минимальная граница X
   */
  getMinX(): number {
    const explicitMinimum = this.props().minX

    if (explicitMinimum !== undefined) {
      return explicitMinimum
    }

    return this.injected && !this.hasScaleOverride()
      ? this.injected.getMinX()
      : this.localScale.minX.value
  }

  /**
   * Returns resolved maximum X-axis bound.
   *
   * Возвращает максимальную границу по оси X.
   * @returns maximum X bound / максимальная граница X
   */
  getMaxX(): number {
    const explicitMaximum = this.props().maxX

    if (explicitMaximum !== undefined) {
      return explicitMaximum
    }

    return this.injected && !this.hasScaleOverride()
      ? this.injected.getMaxX()
      : this.localScale.maxX.value
  }

  /**
   * Returns resolved minimum Y-axis bound.
   *
   * Возвращает минимальную границу по оси Y.
   * @returns minimum Y bound / минимальная граница Y
   */
  getMinY(): number {
    const explicitMinimum = this.props().minY

    if (explicitMinimum !== undefined) {
      return explicitMinimum
    }

    return this.injected && !this.hasScaleOverride()
      ? this.injected.getMinY()
      : this.localScale.minY.value
  }

  /**
   * Returns resolved maximum Y-axis bound.
   *
   * Возвращает максимальную границу по оси Y.
   * @returns maximum Y bound / максимальная граница Y
   */
  getMaxY(): number {
    const explicitMaximum = this.props().maxY

    if (explicitMaximum !== undefined) {
      return explicitMaximum
    }

    return this.injected && !this.hasScaleOverride()
      ? this.injected.getMaxY()
      : this.localScale.maxY.value
  }

  /**
   * Returns resolved minimum bound along the primary value axis.
   *
   * Возвращает минимальную границу по основной оси значений.
   * @returns minimum value bound / минимальная граница значений
   */
  getMinByAxis(): number {
    return this.getDirection() === 'x' ? this.getMinY() : this.getMinX()
  }

  /**
   * Returns resolved maximum bound along the primary value axis.
   *
   * Возвращает максимальную границу по основной оси значений.
   * @returns maximum value bound / максимальная граница значений
   */
  getMaxByAxis(): number {
    return this.getDirection() === 'x' ? this.getMaxY() : this.getMaxX()
  }

  /**
   * Returns resolved custom grid lines.
   *
   * Возвращает пользовательские линии сетки.
   * @returns grid line list or undefined / список линий сетки или undefined
   */
  getGridLines(): ChartGridLineList | undefined {
    return this.props().gridLines ?? this.injected?.getGridLines()
  }

  /**
   * Returns auto-generated X-axis ticks.
   *
   * Возвращает автоматически сгенерированные деления по оси X.
   * @returns X-axis tick list / список делений по оси X
   */
  getTickListX(): ChartTickItem[] {
    if (this.hasScaleOverride() || !this.injected) {
      return this.localScale.tickListX.value
    }

    return this.injected.getTickListX()
  }

  /**
   * Returns auto-generated Y-axis ticks.
   *
   * Возвращает автоматически сгенерированные деления по оси Y.
   * @returns Y-axis tick list / список делений по оси Y
   */
  getTickListY(): ChartTickItem[] {
    if (this.hasScaleOverride() || !this.injected) {
      return this.localScale.tickListY.value
    }

    return this.injected.getTickListY()
  }

  /**
   * Returns resolved rounding step for formatted axis tick values (`0` disables rounding).
   *
   * Возвращает шаг округления отформатированных подписей делений оси (`0` отключает округление).
   * @returns non-negative finite rounding step / неотрицательный конечный шаг округления
   */
  getTickRounding(): number {
    const explicitRounding = this.props().tickRounding

    if (explicitRounding !== undefined) {
      return isNumber(explicitRounding) && Number.isFinite(explicitRounding) && explicitRounding >= 0
        ? explicitRounding
        : 0.1
    }

    return this.injected?.getTickRounding() ?? 0.1
  }

  /**
   * Returns resolved default point visibility mode.
   *
   * Возвращает режим отображения точек по умолчанию.
   * @returns visibility mode or undefined / режим отображения или undefined
   */
  getPointVisibility(): ChartVisibilityMode | undefined {
    return this.props().pointVisibility ?? this.injected?.getPointVisibility()
  }

  /**
   * Returns resolved default label visibility mode.
   *
   * Возвращает режим отображения подписей по умолчанию.
   * @returns visibility mode or undefined / режим отображения или undefined
   */
  getLabelVisibility(): ChartVisibilityMode | undefined {
    return this.props().labelVisibility ?? this.injected?.getLabelVisibility()
  }

  /**
   * Returns resolved dense point threshold.
   *
   * Возвращает порог плотности количества точек.
   * @returns threshold count / пороговое количество
   */
  getDenseThreshold(): number {
    return this.props().denseThreshold ?? this.injected?.getDenseThreshold() ?? 12
  }

  /**
   * Returns all series enriched with coordinates from parent context.
   *
   * Возвращает все серии с координатами из родительского контекста.
   * @returns series coordinate list / список серий с координатами
   */
  getSeriesList(): ChartSeriesCoordinates[] {
    return this.injected?.getSeriesList() ?? []
  }

  /**
   * Returns legend items from parent context.
   *
   * Возвращает элементы легенды из родительского контекста.
   * @returns legend item list / список элементов легенды
   */
  getLegendItems(): ChartLegendItem[] {
    return this.injected?.getLegendItems() ?? []
  }

  /**
   * Returns transformed coordinates for a series by name.
   *
   * Возвращает преобразованные координаты для серии по имени.
   * @param name series name / имя серии
   * @returns coordinate list / список координат
   */
  getSeriesByName(name: string): ChartCoordinateList {
    return this.injected?.getSeriesByName(name) ?? []
  }

  /**
   * Returns all series matching the given visualization type.
   *
   * Возвращает все серии указанного типа визуализации.
   * @param type series type / тип серии
   * @returns matching series list / список подходящих серий
   */
  getSeriesByType(type: ChartSeriesType): ChartSeriesCoordinates[] {
    return this.injected?.getSeriesByType(type) ?? []
  }

  /**
   * Returns sibling points sharing the same category coordinate.
   *
   * Возвращает соседние точки с той же координатой категории.
   * @param point reference coordinate point / опорная точка координат
   * @param type optional series type filter / необязательный фильтр по типу серии
   * @returns peer points list / список соседних точек
   */
  getPeerPointsAtAxis(
    point: ChartCoordinateItem,
    type?: ChartSeriesType
  ): ChartPeerPoint[] {
    return this.injected?.getPeerPointsAtAxis(point, type) ?? []
  }

  /**
   * Returns series index among all series.
   *
   * Возвращает индекс серии среди всех серий.
   * @param name series name / имя серии
   * @returns zero-based index or -1 / индекс с нуля или -1
   */
  getSeriesPosition(name: string): number {
    return this.injected?.getSeriesPosition(name) ?? 0
  }

  /**
   * Returns series index among series of the same type.
   *
   * Возвращает индекс серии среди серий того же типа.
   * @param type series type / тип серии
   * @param name series name / имя серии
   * @returns zero-based index or 0 / индекс с нуля или 0
   */
  getSeriesPositionByType(
    type: ChartSeriesType,
    name: string
  ): number {
    return this.injected?.getSeriesPositionByType(type, name) ?? 0
  }

  /**
   * Returns active focus item from parent context.
   *
   * Возвращает активный элемент фокуса из родительского контекста.
   * @returns focus item or undefined / элемент фокуса или undefined
   */
  getFocus(): ChartFocusItem | undefined {
    return this.injected?.getFocus()
  }

  /**
   * Returns active focus index for a named series.
   *
   * Возвращает индекс активного фокуса для указанной серии.
   * @param name series name / имя серии
   * @returns point index or undefined / индекс точки или undefined
   */
  getFocusIndex(name: string): number | undefined {
    return this.injected?.getFocusIndex(name)
  }

  /**
   * Returns resolved tooltip position from parent context.
   *
   * Возвращает вычисленную позицию подсказки из родительского контекста.
   * @returns tooltip position or undefined / позиция подсказки или undefined
   */
  getTooltipPosition(): ChartPoint2D | undefined {
    return this.injected?.getTooltipPosition()
  }

  /**
   * Returns active tooltip items from parent context.
   *
   * Возвращает активные элементы подсказки из родительского контекста.
   * @returns tooltip items list / список элементов подсказки
   */
  getTooltipItems(): ChartTooltipItem[] {
    return this.injected?.getTooltipItems() ?? []
  }

  /**
   * Converts a single raw data point using either parent context or local fallback scale.
   *
   * Преобразует одну исходную точку через родительский контекст или локальный резервный масштаб.
   * @param item raw input point / исходная точка данных
   * @returns transformed coordinate item / преобразованная точка координат
   */
  toCoordinateItem<T extends ChartCoordinateInput>(item: T): ChartCoordinateItem<T> {
    if (this.hasScaleOverride() || this.hasSizeOverride() || !this.injected) {
      return this.localScale.toCoordinateItem(item)
    }

    return this.injected.toCoordinateItem(item)
  }

  /**
   * Returns resolved lazy downsampling point limit (`>= 2`), or `undefined` when disabled.
   *
   * Возвращает определённый лимит точек для ленивого прореживания (`>= 2`) или `undefined`.
   * @returns downsampling point limit or undefined / лимит точек или undefined
   */
  getMaxPoints(): number | undefined {
    return this.props().maxPoints ?? this.injected?.getMaxPoints?.()
  }

  /**
   * Converts a list of raw data points using either parent context or local fallback scale,
   * applying lazy downsampling when `maxPoints >= 2`.
   *
   * Преобразует список исходных точек через родительский контекст или локальный резервный масштаб,
   * применяя ленивое прореживание при `maxPoints >= 2`.
   * @param list raw point list / исходный список точек
   * @param seriesType optional series type selecting downsampling strategy / необязательный тип серии
   * @returns transformed coordinate list / список преобразованных точек
   */
  toCoordinates<T extends ChartCoordinateInput>(
    list: readonly T[],
    seriesType: ChartSeriesType = 'line'
  ): ChartCoordinateList<T> {
    const effectiveList = this.downsampleListIfNeeded(list, seriesType)

    if (this.hasScaleOverride() || this.hasSizeOverride() || !this.injected) {
      return this.localScale.toCoordinates(effectiveList)
    }

    return this.injected.toCoordinates(effectiveList)
  }

  /**
   * Registers or updates a slot-composed series in the ancestor Chart context.
   * Automatically unregisters when the current Vue scope disposes.
   *
   * Регистрирует или обновляет вложенную серию в родительском контексте Chart.
   * Автоматически удаляет регистрацию при завершении текущей области видимости Vue.
   * @param registration series registration payload / данные регистрации серии
   */
  registerSeries(registration: ChartSeriesRegistration): void {
    if (!this.injected) {
      return
    }

    if (
      this.registeredSeriesName !== undefined
      && this.registeredSeriesName !== registration.name
    ) {
      this.injected.unregisterSeries(this.registeredSeriesName)
    }

    this.registeredSeriesName = registration.name
    this.injected.registerSeries(registration)

    if (!this.hasScopeDispose && getCurrentScope()) {
      this.hasScopeDispose = true
      onScopeDispose(() => {
        this.unregisterSeries()
      })
    }
  }

  /**
   * Unregisters the currently registered series from the ancestor Chart context.
   *
   * Удаляет регистрацию текущей серии из родительского контекста Chart.
   */
  unregisterSeries(): void {
    if (this.injected && this.registeredSeriesName !== undefined) {
      this.injected.unregisterSeries(this.registeredSeriesName)
      this.registeredSeriesName = undefined
    }
  }

  /**
   * Requests DOM element hit-testing for focus tracking in the ancestor Chart.
   *
   * Запрашивает режим определения фокуса по DOM-элементам в родительском Chart.
   */
  activateFocusByElement(): void {
    this.injected?.activateFocusByElement()
  }

  /**
   * Requests a batched label overlap recalculation in the ancestor Chart.
   *
   * Запрашивает пакетный пересчёт пересечений подписей в родительском Chart.
   */
  requestOverlapUpdate(): void {
    this.injected?.requestOverlapUpdate()
  }

  /**
   * Lazily creates a local fallback ChartScale merging explicit props over injected values.
   *
   * Лениво создаёт локальный резервный ChartScale, объединяя явные свойства поверх инжектированных значений.
   * @returns local ChartScale instance / локальный экземпляр ChartScale
   */
  protected get localScale(): ChartScale {
    if (!this.localScaleInstance) {
      this.localScaleInstance = new ChartScale(
        () => {
          const properties = this.props()
          const injected = this.injected

          return {
            direction: properties.direction ?? injected?.getDirection(),
            minX: properties.minX ?? injected?.getMinX(),
            maxX: properties.maxX ?? injected?.getMaxX(),
            minY: properties.minY ?? injected?.getMinY(),
            maxY: properties.maxY ?? injected?.getMaxY(),
            tickCountX: properties.tickCountX,
            tickCountY: properties.tickCountY,
            tickRounding: properties.tickRounding ?? injected?.getTickRounding(),
            stackedX: properties.stackedX ?? (injected?.getDirection() === 'x' ? injected.isStacked() : undefined),
            stackedY: properties.stackedY ?? (injected?.getDirection() === 'y' ? injected.isStacked() : undefined),
            gridLines: properties.gridLines ?? injected?.getGridLines(),
            paddingX: properties.paddingX ?? injected?.getPaddingX(),
            paddingY: properties.paddingY ?? (
              injected ? injected.getPaddingY() - injected.getPaddingTop() : undefined
            ),
            paddingTop: properties.paddingTop ?? injected?.getPaddingTop(),
            resolution: properties.resolution ?? injected?.getResolution()
          }
        },
        {
          getRawWidth: () => {
            const explicitWidth = this.props().width

            if (explicitWidth !== undefined) {
              return explicitWidth
            }

            return this.injected
              ? this.injected.getWidth() * this.injected.getResolution()
              : 0
          },
          getRawHeight: () => {
            const explicitHeight = this.props().height

            if (explicitHeight !== undefined) {
              return explicitHeight
            }

            return this.injected
              ? this.injected.getHeight() * this.injected.getResolution()
              : 0
          },
          getSeriesList: () => this.options.getSeriesList?.() ?? this.injected?.getSeriesList() ?? []
        }
      )
    }

    return this.localScaleInstance
  }

  /**
   * Checks whether explicit props override any scale-related parameter.
   *
   * Проверяет, переопределяют ли явные свойства какой-либо параметр масштаба.
   * @returns true if a scale override is set / true, если задано переопределение масштаба
   */
  protected hasScaleOverride(): boolean {
    const properties = this.props()

    return properties.direction !== undefined
      || properties.minX !== undefined
      || properties.maxX !== undefined
      || properties.minY !== undefined
      || properties.maxY !== undefined
      || properties.tickCountX !== undefined
      || properties.tickCountY !== undefined
      || properties.tickRounding !== undefined
      || properties.stackedX !== undefined
      || properties.stackedY !== undefined
      || properties.gridLines !== undefined
      || properties.paddingX !== undefined
      || properties.paddingY !== undefined
      || properties.paddingTop !== undefined
  }

  /**
   * Checks whether explicit props override any size or resolution parameter.
   *
   * Проверяет, переопределяют ли явные свойства размер или множитель разрешения.
   * @returns true if a size override is set / true, если задано переопределение размера
   */
  protected hasSizeOverride(): boolean {
    const properties = this.props()

    return properties.width !== undefined
      || properties.height !== undefined
      || properties.resolution !== undefined
  }

  /**
   * Lazily instantiates ChartDownsample and compresses a raw list only when `maxPoints >= 2` and `list.length > maxPoints`.
   *
   * Лениво создаёт ChartDownsample и сжимает список только при `maxPoints >= 2` и превышении лимита.
   * @param list raw data point list / исходный список точек
   * @param seriesType series type selecting compression strategy / тип серии
   * @returns original or downsampled point list / исходный или прореженный список
   */
  protected downsampleListIfNeeded<T extends ChartCoordinateInput>(
    list: readonly T[],
    seriesType: ChartSeriesType
  ): readonly T[] {
    const maxPoints = this.getMaxPoints()

    if (!ChartDownsample.is({ maxPoints }) || list.length <= Math.floor(maxPoints!)) {
      return list
    }

    if (!this.downsampleInstance) {
      this.downsampleInstance = new ChartDownsample()
    }

    return this.downsampleInstance.downsampleData(
      list,
      seriesType,
      this.getDirection(),
      maxPoints
    )
  }
}
