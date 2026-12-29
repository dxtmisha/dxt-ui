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
import { ChartSeriesWaterfallItems } from './ChartSeriesWaterfallItems'
import { ChartSeriesWaterfallLabels } from './ChartSeriesWaterfallLabels'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesWaterfallProps } from './props'
import type {
  ChartSeriesWaterfallComponents,
  ChartSeriesWaterfallEmits,
  ChartSeriesWaterfallSlots
} from './types'

/** ChartSeriesWaterfall dependency constructors type / Тип конструкторов зависимостей ChartSeriesWaterfall */
export type ChartSeriesWaterfallConstructors = {
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Waterfall bars and connectors calculator constructor / Конструктор расчёта столбцов и коннекторов waterfall */
  items: typeof ChartSeriesWaterfallItems
  /** Positioned labels calculator constructor / Конструктор позиционированных подписей */
  labels: typeof ChartSeriesWaterfallLabels
}

/**
 * Orchestrator class for cascade / waterfall chart series (ChartSeriesWaterfall).
 *
 * Класс-оркестратор для каскадных серий графика (ChartSeriesWaterfall).
 */
export class ChartSeriesWaterfall extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesWaterfallComponents,
  ChartSeriesWaterfallEmits,
  ChartSeriesWaterfallSlots,
  ChartSeriesWaterfallProps,
  ChartSeriesWaterfallConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesWaterfallConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'waterfall',
                label: this.props.label,
                data: this.props.data,
                type: 'waterfall' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    items: {
      item: ChartSeriesWaterfallItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    labels: {
      item: ChartSeriesWaterfallLabels,
      parameters: () => [
        this.props,
        () => this.i('items')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesWaterfall.
   *
   * Конструктор для ChartSeriesWaterfall.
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
    props: Readonly<ChartSeriesWaterfallProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesWaterfallComponents, ChartSeriesWaterfallProps>,
    slots?: ChartSeriesWaterfallSlots,
    emits?: ConstrEmit<ChartSeriesWaterfallEmits>,
    constructors?: Partial<ChartSeriesWaterfallConstructors>,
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
            this.props.palettePositive,
            this.props.paletteNegative,
            this.props.paletteTotal,
            this.props.barStyle,
            this.props.maxSize,
            this.props.borderRadius,
            this.props.showConnectors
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
    return this.props.name ?? 'waterfall'
  }

  /**
   * Returns palette CSS classes for an individual bar or label element.
   *
   * Возвращает CSS-классы палитры для отдельного столбца или подписи.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Synchronizes inline slot-composed waterfall series registration with parent Chart context.
   *
   * Синхронизирует регистрацию вложенной серии waterfall с родительским контекстом Chart.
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
      type: 'waterfall',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        palettePositive: this.props.palettePositive,
        paletteNegative: this.props.paletteNegative,
        paletteTotal: this.props.paletteTotal,
        barStyle: this.props.barStyle,
        maxSize: this.props.maxSize,
        borderRadius: this.props.borderRadius,
        showConnectors: this.props.showConnectors
      }
    })
  }
}
