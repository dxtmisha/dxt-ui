import { getCurrentScope, watch, type Ref } from 'vue'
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
import { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartSeriesHeatmapCells } from './ChartSeriesHeatmapCells'
import { ChartSeriesHeatmapLabels } from './ChartSeriesHeatmapLabels'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesHeatmapProps } from './props'
import type {
  ChartSeriesHeatmapComponents,
  ChartSeriesHeatmapEmits,
  ChartSeriesHeatmapSlots
} from './types'

/** ChartSeriesHeatmap dependency constructors type / Тип конструкторов зависимостей ChartSeriesHeatmap */
export type ChartSeriesHeatmapConstructors = {
  /** Heatmap cell geometry calculator constructor / Конструктор расчёта ячеек тепловой карты */
  cells: typeof ChartSeriesHeatmapCells
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Positioned cell labels calculator constructor / Конструктор подписей ячеек */
  labels: typeof ChartSeriesHeatmapLabels
}

/**
 * Orchestrator class for heatmap matrix chart series (ChartSeriesHeatmap).
 *
 * Класс-оркестратор для серий тепловой карты (ChartSeriesHeatmap).
 */
export class ChartSeriesHeatmap extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesHeatmapComponents,
  ChartSeriesHeatmapEmits,
  ChartSeriesHeatmapSlots,
  ChartSeriesHeatmapProps,
  ChartSeriesHeatmapConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesHeatmapConstructors> = {
    cells: {
      item: ChartSeriesHeatmapCells,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'heatmap',
                label: this.props.label,
                data: this.props.data,
                type: 'heatmap' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    labels: {
      item: ChartSeriesHeatmapLabels,
      parameters: () => [
        this.props,
        () => this.i('cells')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesHeatmap.
   *
   * Конструктор для ChartSeriesHeatmap.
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
    props: Readonly<ChartSeriesHeatmapProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesHeatmapComponents, ChartSeriesHeatmapProps>,
    slots?: ChartSeriesHeatmapSlots,
    emits?: ConstrEmit<ChartSeriesHeatmapEmits>,
    constructors?: Partial<ChartSeriesHeatmapConstructors>,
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

    const context = this.i('context')

    if (context.hasContext()) {
      this.syncSeries()

      if (getCurrentScope()) {
        watch(
          () => [
            this.props.name,
            this.props.label,
            this.props.data,
            this.props.direction,
            this.props.palette,
            this.props.minOpacity,
            this.props.maxOpacity,
            this.props.cellGap,
            this.props.cellRadius
          ],
          () => {
            this.syncSeries()
            context.requestOverlapUpdate()
          }
        )
      }
    }
  }

  /**
   * Decorative ARIA attributes (semantic summary lives on master Chart).
   *
   * Декоративные ARIA-атрибуты (семантическое описание находится на главном Chart).
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.hidden()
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
   * Dynamic palette classes for the heatmap container.
   *
   * Динамические классы палитры для контейнера тепловой карты.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), this.props.palette)
  }

  /**
   * CSS custom property name for label horizontal coordinate.
   *
   * Имя CSS-переменной горизонтальной координаты подписи.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleX(): string {
    return this.naming.getStyle('x')
  }

  /**
   * CSS custom property name for label vertical coordinate.
   *
   * Имя CSS-переменной вертикальной координаты подписи.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleY(): string {
    return this.naming.getStyle('y')
  }

  /**
   * Resolved series name used for focus tracking attributes.
   *
   * Итоговое имя серии для атрибутов отслеживания фокуса.
   * @returns series name / имя серии
   */
  get seriesName(): string {
    return this.props.name ?? 'heatmap'
  }

  /**
   * Returns palette CSS classes for an individual cell or label element.
   *
   * Возвращает CSS-классы палитры для отдельной ячейки или подписи.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Synchronizes inline slot-composed heatmap series registration with parent Chart context.
   *
   * Синхронизирует регистрацию вложенной серии тепловой карты с родительским контекстом Chart.
   */
  protected syncSeries(): void {
    const context = this.i('context')

    if (!context.hasContext()) {
      return
    }

    if (this.props.data === undefined) {
      context.unregisterSeries()
      return
    }

    context.registerSeries({
      name: this.seriesName,
      label: this.props.label,
      data: this.props.data,
      type: 'heatmap',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        minOpacity: this.props.minOpacity,
        maxOpacity: this.props.maxOpacity,
        cellGap: this.props.cellGap,
        cellRadius: this.props.cellRadius
      }
    })
  }
}
