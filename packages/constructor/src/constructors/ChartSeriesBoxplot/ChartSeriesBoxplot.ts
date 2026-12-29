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
import { ChartSeriesBoxplotItems } from './ChartSeriesBoxplotItems'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesBoxplotProps } from './props'
import type {
  ChartSeriesBoxplotComponents,
  ChartSeriesBoxplotEmits,
  ChartSeriesBoxplotSlots
} from './types'

/** ChartSeriesBoxplot dependency constructors type / Тип конструкторов зависимостей ChartSeriesBoxplot */
export type ChartSeriesBoxplotConstructors = {
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Boxplot geometry calculator constructor / Конструктор расчёта геометрии boxplot */
  items: typeof ChartSeriesBoxplotItems
}

/**
 * Orchestrator class for statistical box-and-whisker chart series (ChartSeriesBoxplot).
 *
 * Класс-оркестратор для статистических серий «ящик с усами» (ChartSeriesBoxplot).
 */
export class ChartSeriesBoxplot extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesBoxplotComponents,
  ChartSeriesBoxplotEmits,
  ChartSeriesBoxplotSlots,
  ChartSeriesBoxplotProps,
  ChartSeriesBoxplotConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesBoxplotConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'boxplot',
                label: this.props.label,
                data: this.props.data,
                type: 'boxplot' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    items: {
      item: ChartSeriesBoxplotItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesBoxplot.
   *
   * Конструктор для ChartSeriesBoxplot.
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
    props: Readonly<ChartSeriesBoxplotProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesBoxplotComponents, ChartSeriesBoxplotProps>,
    slots?: ChartSeriesBoxplotSlots,
    emits?: ConstrEmit<ChartSeriesBoxplotEmits>,
    constructors?: Partial<ChartSeriesBoxplotConstructors>,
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
            this.props.boxStyle,
            this.props.maxSize,
            this.props.borderRadius,
            this.props.strokeWidth,
            this.props.showOutliers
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
   * Dynamic direction and palette classes.
   *
   * Динамические классы направления и палитры.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    const context = this.i('context')

    return {
      [this.naming.getStatusClass('direction', context.getDirection())]: true,
      ...ChartContextInclude.getPaletteClasses(this.naming.getDesign(), this.props.palette)
    }
  }

  /**
   * Resolved series name used for focus tracking attributes.
   *
   * Итоговое имя серии для атрибутов отслеживания фокуса.
   * @returns series name / имя серии
   */
  get seriesName(): string {
    return this.props.name ?? 'boxplot'
  }

  /**
   * Returns palette CSS classes for an individual boxplot group.
   *
   * Возвращает CSS-классы палитры для отдельного элемента boxplot.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Synchronizes inline slot-composed boxplot series registration with parent Chart context.
   *
   * Синхронизирует регистрацию вложенной серии boxplot с родительским контекстом Chart.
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
      type: 'boxplot',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        boxStyle: this.props.boxStyle,
        maxSize: this.props.maxSize,
        borderRadius: this.props.borderRadius,
        strokeWidth: this.props.strokeWidth,
        showOutliers: this.props.showOutliers
      }
    })
  }
}
