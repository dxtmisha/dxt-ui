import { getCurrentInstance, shallowRef, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ChartDownsample } from '../../classes/Chart/ChartDownsample'
import { ChartMath } from '../../classes/Chart/ChartMath'
import { ChartProvideInclude } from '../../classes/Chart/ChartProvideInclude'
import { ChartScale } from '../../classes/Chart/ChartScale'
import { TextInclude } from '../../classes/TextInclude'

import { ChartAxisInclude } from '../ChartAxis'
import { ChartGridInclude } from '../ChartGrid'
import { ChartLegendInclude } from '../ChartLegend'
import { ChartReferenceLineInclude } from '../ChartReferenceLine'
import { ChartSeriesBarInclude } from '../ChartSeriesBar'
import { ChartSeriesBoxplotInclude } from '../ChartSeriesBoxplot'
import { ChartSeriesCandlestickInclude } from '../ChartSeriesCandlestick'
import { ChartSeriesHeatmapInclude } from '../ChartSeriesHeatmap'
import { ChartSeriesLineInclude } from '../ChartSeriesLine'
import { ChartSeriesLollipopInclude } from '../ChartSeriesLollipop'
import { ChartSeriesRangeInclude } from '../ChartSeriesRange'
import { ChartSeriesScatterInclude } from '../ChartSeriesScatter'
import { ChartSeriesWaterfallInclude } from '../ChartSeriesWaterfall'
import { ChartTooltipInclude } from '../ChartTooltip'
import { SkeletonInclude } from '../Skeleton'

import { ChartData } from './ChartData'
import { ChartFocus } from './ChartFocus'
import { ChartOverlap } from './ChartOverlap'
import { ChartSeries } from './ChartSeries'
import { ChartSize } from './ChartSize'

import type { AriaList } from '../../types/ariaTypes'
import type {
  ChartContext,
  ChartLegendItem
} from '../../types/chartTypes'
import type { ChartProps } from './props'
import type {
  ChartComponents,
  ChartEmits,
  ChartExpose,
  ChartSlots
} from './types'

/** Chart dependency constructors type / Тип конструкторов зависимостей Chart */
export type ChartConstructors = {
  /** X-axis include adapter constructor / Конструктор адаптера оси X */
  chartAxisX: typeof ChartAxisInclude
  /** Y-axis include adapter constructor / Конструктор адаптера оси Y */
  chartAxisY: typeof ChartAxisInclude
  /** Grid include adapter constructor / Конструктор адаптера сетки */
  chartGrid: typeof ChartGridInclude
  /** Legend include adapter constructor / Конструктор адаптера легенды */
  chartLegend: typeof ChartLegendInclude
  /** Reference line include adapter constructor / Конструктор адаптера опорной линии */
  chartReferenceLine: typeof ChartReferenceLineInclude
  /** Bar series include adapter constructor / Конструктор адаптера столбчатой серии */
  chartSeriesBar: typeof ChartSeriesBarInclude
  /** Boxplot series include adapter constructor / Конструктор адаптера серии boxplot */
  chartSeriesBoxplot: typeof ChartSeriesBoxplotInclude
  /** Candlestick series include adapter constructor / Конструктор адаптера серии свечей */
  chartSeriesCandlestick: typeof ChartSeriesCandlestickInclude
  /** Heatmap series include adapter constructor / Конструктор адаптера серии тепловой карты */
  chartSeriesHeatmap: typeof ChartSeriesHeatmapInclude
  /** Line series include adapter constructor / Конструктор адаптера линейной серии */
  chartSeriesLine: typeof ChartSeriesLineInclude
  /** Lollipop series include adapter constructor / Конструктор адаптера серии lollipop */
  chartSeriesLollipop: typeof ChartSeriesLollipopInclude
  /** Range series include adapter constructor / Конструктор адаптера серии диапазона */
  chartSeriesRange: typeof ChartSeriesRangeInclude
  /** Scatter series include adapter constructor / Конструктор адаптера точечной серии */
  chartSeriesScatter: typeof ChartSeriesScatterInclude
  /** Waterfall series include adapter constructor / Конструктор адаптера серии waterfall */
  chartSeriesWaterfall: typeof ChartSeriesWaterfallInclude
  /** Tooltip include adapter constructor / Конструктор адаптера подсказки */
  chartTooltip: typeof ChartTooltipInclude
  /** Unified chart data manager constructor / Конструктор менеджера данных графика */
  data: typeof ChartData
  /** Lazy data downsampling engine constructor / Конструктор ленивого движка прореживания данных */
  downsample: typeof ChartDownsample
  /** Focus and keyboard navigation manager constructor / Конструктор менеджера фокуса и клавиатурной навигации */
  focus: typeof ChartFocus
  /** Label collision detection manager constructor / Конструктор менеджера пересечений подписей */
  overlap: typeof ChartOverlap
  /** Vue context provider constructor / Конструктор провайдера контекста Vue */
  provide: typeof ChartProvideInclude
  /** Reactive scale and coordinate engine constructor / Конструктор движка масштабирования и координат */
  scale: typeof ChartScale
  /** Enriched series coordinates manager constructor / Конструктор менеджера координат серий */
  series: typeof ChartSeries
  /** Canvas resize observer manager constructor / Конструктор наблюдателя размеров области графика */
  size: typeof ChartSize
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Master orchestrator class for the Chart constructor.
 * Coordinates sizing, scaling, series registration, focus/tooltip interactions, label overlap detection,
 * synchronous `provide/inject` context, and child sub-component rendering.
 *
 * Главный класс-оркестратор конструктора Chart.
 * Координирует размеры, масштабирование, регистрацию серий, фокус/подсказки, устранение пересечений подписей,
 * синхронный контекст `provide/inject` и рендеринг дочерних подкомпонентов.
 */
export class Chart extends DesignLogicAbstract<
  HTMLDivElement,
  ChartComponents,
  ChartEmits,
  ChartSlots,
  ChartProps,
  ChartConstructors
> {
  /** Reference to the inner canvas container element observed for sizing / Ссылка на контейнер области графика для отслеживания размеров */
  readonly canvasElement = shallowRef<HTMLDivElement | undefined>()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartConstructors> = {
    chartAxisX: {
      item: ChartAxisInclude,
      canCreate: () => this.isShowAxisX(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ axis: 'x' }),
        'x'
      ]
    },
    chartAxisY: {
      item: ChartAxisInclude,
      canCreate: () => this.isShowAxisY(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ axis: 'y' }),
        'y'
      ]
    },
    chartGrid: {
      item: ChartGridInclude,
      canCreate: () => Boolean(this.components?.is('chartGrid')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ lineStyle: this.props.gridLineStyle })
      ]
    },
    chartLegend: {
      item: ChartLegendInclude,
      canCreate: () => Boolean(this.props.showLegend) && Boolean(this.components?.is('chartLegend')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          onSelect: (entry: ChartLegendItem) => this.emits?.('legendSelect', entry)
        })
      ]
    },
    chartReferenceLine: {
      item: ChartReferenceLineInclude,
      canCreate: () => Boolean(this.components?.is('chartReferenceLine')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesBar: {
      item: ChartSeriesBarInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesBar')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesBoxplot: {
      item: ChartSeriesBoxplotInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesBoxplot')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesCandlestick: {
      item: ChartSeriesCandlestickInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesCandlestick')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesHeatmap: {
      item: ChartSeriesHeatmapInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesHeatmap')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesLine: {
      item: ChartSeriesLineInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesLine')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesLollipop: {
      item: ChartSeriesLollipopInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesLollipop')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesRange: {
      item: ChartSeriesRangeInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesRange')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesScatter: {
      item: ChartSeriesScatterInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesScatter')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartSeriesWaterfall: {
      item: ChartSeriesWaterfallInclude,
      canCreate: () => Boolean(this.components?.is('chartSeriesWaterfall')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    chartTooltip: {
      item: ChartTooltipInclude,
      canCreate: () => Boolean(this.props.showTooltip !== false) && Boolean(this.components?.is('chartTooltip')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    data: {
      item: ChartData,
      parameters: () => [
        this.props,
        () => this.callInstance('downsample', item => item)
      ]
    },
    downsample: {
      item: ChartDownsample,
      canCreate: () => ChartDownsample.is(this.props),
      parameters: () => [
        this.props
      ]
    },
    focus: {
      item: ChartFocus,
      parameters: () => [
        this.props,
        this.canvasElement,
        () => this.i('scale'),
        () => this.i('series'),
        this.emits
      ]
    },
    overlap: {
      item: ChartOverlap,
      parameters: () => [
        this.props,
        this.element,
        this.naming
      ]
    },
    provide: {
      item: ChartProvideInclude,
      parameters: () => [
        this.createContext()
      ]
    },
    scale: {
      item: ChartScale,
      parameters: () => [
        () => this.props,
        {
          getRawWidth: () => this.i('size').rawWidth,
          getRawHeight: () => this.i('size').rawHeight,
          getSeriesList: () => this.i('data').list.value,
          defaultDirection: 'x',
          defaultResolution: 2,
          defaultPaddingX: 4,
          defaultPaddingY: 0,
          defaultPaddingTop: 4,
          defaultTickCountX: 4,
          defaultTickCountY: 4,
          defaultTickRounding: 0.1
        }
      ]
    },
    series: {
      item: ChartSeries,
      parameters: () => [
        this.props,
        () => this.i('data'),
        () => this.i('scale')
      ]
    },
    size: {
      item: ChartSize,
      parameters: () => [
        this.props,
        this.canvasElement,
        () => this.i('overlap').schedule()
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    }
  }

  /**
   * Constructor for Chart.
   * Eagerly instantiates `provide` during setup so descendant components receive ChartContext via `inject`.
   * Starts `size` and `overlap` lifecycle observers so canvas sizing and label collision checks run on mount.
   *
   * Конструктор для Chart.
   * Синхронно инициализирует `provide` во время setup, чтобы дочерние компоненты получали ChartContext через `inject`.
   * Запускает наблюдатели жизненного цикла `size` и `overlap`.
   * @param props input properties / входные свойства
   * @param element root element reference / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slot registry / реестр именованных слотов
   * @param emits component event emitter / функция событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла компонента
   */
  constructor(
    props: Readonly<ChartProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartComponents, ChartProps>,
    slots?: ChartSlots,
    emits?: ConstrEmit<ChartEmits>,
    constructors?: Partial<ChartConstructors>,
    hasLifecycle: boolean = true
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      hasLifecycle
    )

    if (getCurrentInstance()) {
      this.i('provide')
    }

    this.i('size')
    this.i('overlap')
  }

  /**
   * Semantic ARIA attributes for the chart figure.
   *
   * Семантические ARIA-атрибуты для фигуры графика.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('figure'),
      ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').chart),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns bindings object / объект привязок
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Interactive event and keyboard bindings for the chart canvas element.
   *
   * Интерактивные обработчики событий и клавиатуры для области графика.
   * @returns canvas bindings object / объект привязок области графика
   */
  get canvasBinds(): ConstrBind {
    const focus = this.i('focus')

    return {
      tabindex: this.props.disabled ? -1 : 0,
      onClick: focus.onSelect,
      onMousemove: focus.onPointerMove,
      onMouseleave: focus.clearFocus,
      onTouchmovePassive: focus.onPointerMove,
      onTouchend: focus.clearFocus,
      onKeydown: focus.onKeydown
    }
  }

  /**
   * Dynamic modifier classes for dense threshold and ready state.
   *
   * Динамические классы для плотного состояния и готовности размеров.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    const canRender = this.isRender()
    const denseThreshold = this.props.denseThreshold ?? 12
    const gridCount = canRender ? ChartMath.getGridLinesX(this.props.gridLines).length : 0

    return {
      [this.naming.getStatusClass('dense')]: canRender && denseThreshold > 0 && gridCount >= denseThreshold,
      [this.naming.getStatusClass('empty')]: canRender && this.isEmpty(),
      [this.naming.getStatusClass('ready')]: canRender && this.i('size').isReady()
    }
  }

  /**
   * Resolved localized text displayed in the empty state.
   *
   * Итоговый локализованный текст пустого состояния.
   * @returns empty state text / текст пустого состояния
   */
  get emptyText(): string {
    return this.i('text').noData ?? 'No data'
  }

  /**
   * Exposed imperative API methods.
   *
   * Экспортируемые императивные методы API.
   * @returns exposed API object / объект экспортируемого API
   */
  get expose(): ChartExpose {
    return {
      updateSize: () => this.i('size').updateSize(),
      updateOverlap: () => this.i('overlap').schedule(),
      getFocus: () => this.i('focus').focus.value,
      clearFocus: () => this.i('focus').clearFocus()
    }
  }

  /**
   * Checks whether all chart series contain no data points.
   *
   * Проверяет, отсутствуют ли точки данных во всех сериях графика.
   * @returns true when chart has no data points / true, если нет точек данных
   */
  isEmpty(): boolean {
    const dataList = this.i('data').list.value

    return dataList.length === 0 || dataList.every(
      entry => entry.data.every(point => ChartMath.isDataPointNull(point))
    )
  }

  /**
   * Checks whether X-axis labels should be displayed.
   *
   * Проверяет, должны ли отображаться подписи по оси X.
   * @returns true if X-axis should render / true, если ось X должна отображаться
   */
  isShowAxisX(): boolean {
    const axisVisibility = this.props.axisVisibility ?? 'all'

    return axisVisibility !== 'y' && axisVisibility !== 'none'
  }

  /**
   * Checks whether chart content should render (defers until client mount when `clientOnly` is true).
   *
   * Проверяет, должно ли рендериться содержимое графика (откладывается до монтирования на клиенте при `clientOnly: true`).
   * @returns true if chart content should render / true, если содержимое графика должно рендериться
   */
  isRender(): boolean {
    return !this.props.clientOnly || this.isMounted.value
  }

  /**
   * Checks whether Y-axis labels should be displayed.
   *
   * Проверяет, должны ли отображаться подписи по оси Y.
   * @returns true if Y-axis should render / true, если ось Y должна отображаться
   */
  isShowAxisY(): boolean {
    const axisVisibility = this.props.axisVisibility ?? 'all'

    return axisVisibility !== 'x' && axisVisibility !== 'none'
  }

  /**
   * Returns skeleton background class when `isSkeleton` is enabled.
   *
   * Возвращает класс фона скелетона при включённом `isSkeleton`.
   * @returns background skeleton class / имя класса фона скелетона
   */
  getSkeletonBackgroundClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classBackground, '')
  }

  /**
   * Returns skeleton hide class when `isSkeleton` is enabled.
   *
   * Возвращает класс скрытия скелетона при включённом `isSkeleton`.
   * @returns none skeleton class / имя класса скрытия скелетона
   */
  getSkeletonNoneClass(): string {
    return this.callInstance('skeleton', item => item.classesSkeleton.classNone, '')
  }

  /**
   * Creates the lazy ChartContext adapter passed to descendant components via Vue `provide`.
   *
   * Создаёт ленивый адаптер ChartContext, передаваемый дочерним компонентам через Vue `provide`.
   * @returns ChartContext implementation / реализация ChartContext
   */
  protected createContext(): ChartContext {
    return {
      getDirection: () => this.i('scale').direction,
      getGridVisibility: () => this.props.gridVisibility ?? 'all',
      isBaseline: () => this.props.showBaseline ?? true,
      getGridLineStyle: () => this.props.gridLineStyle ?? 'solid',
      isDisabled: () => Boolean(this.props.disabled),
      isStacked: () => this.i('scale').isStacked(),
      isShowTooltip: () => this.props.showTooltip !== false,
      isCompact: () => Boolean(this.props.compact),
      getResolution: () => this.i('scale').resolution,
      getWidth: () => this.i('scale').width,
      getHeight: () => this.i('scale').height,
      getViewBox: () => this.i('scale').viewBox,
      getPaddingX: () => this.i('scale').paddingX,
      getPaddingY: () => this.i('scale').paddingY,
      getPaddingTop: () => this.i('scale').paddingTop,
      getPaddingSizeX: () => this.i('scale').paddingSizeX,
      getPaddingSizeY: () => this.i('scale').paddingSizeY,
      getMinX: () => this.i('scale').minX.value,
      getMaxX: () => this.i('scale').maxX.value,
      getMinY: () => this.i('scale').minY.value,
      getMaxY: () => this.i('scale').maxY.value,
      getMinByAxis: () => this.i('scale').minByAxis,
      getMaxByAxis: () => this.i('scale').maxByAxis,
      getGridLines: () => this.props.gridLines,
      getTickListX: () => this.i('scale').tickListX.value,
      getTickListY: () => this.i('scale').tickListY.value,
      getTickRounding: () => this.i('scale').tickRounding,
      getPointVisibility: () => this.props.pointVisibility,
      getLabelVisibility: () => this.props.labelVisibility,
      getDenseThreshold: () => this.props.denseThreshold ?? 12,
      getMaxPoints: () => this.props.maxPoints,
      getSeriesList: () => this.i('series').list.value,
      getLegendItems: () => this.i('series').legendItems.value,
      getSeriesByName: name => this.i('series').getSeriesByName(name),
      getSeriesByType: type => this.i('series').getSeriesByType(type),
      getPeerPointsAtAxis: (point, type) => this.i('series').getPeerPointsAtAxis(point, type),
      getSeriesPosition: name => this.i('series').getSeriesPosition(name),
      getSeriesPositionByType: (type, name) => this.i('series').getSeriesPositionByType(type, name),
      getFocus: () => this.i('focus').focus.value,
      getFocusIndex: name => this.i('focus').getFocusIndex(name),
      getTooltipPosition: () => this.i('focus').tooltipPosition.value,
      getTooltipItems: () => this.i('focus').tooltipItems.value,
      toCoordinates: list => this.i('scale').toCoordinates(list),
      toCoordinateItem: item => this.i('scale').toCoordinateItem(item),
      registerSeries: registration => this.i('data').registerSeries(registration),
      unregisterSeries: name => this.i('data').unregisterSeries(name),
      activateFocusByElement: () => this.i('focus').activateFocusByElement(),
      requestOverlapUpdate: () => this.i('overlap').schedule()
    }
  }
}
