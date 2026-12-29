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
import { ChartSeriesCandlestickItems } from './ChartSeriesCandlestickItems'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesCandlestickProps } from './props'
import type {
  ChartSeriesCandlestickComponents,
  ChartSeriesCandlestickEmits,
  ChartSeriesCandlestickSlots
} from './types'

/** ChartSeriesCandlestick dependency constructors type / Тип конструкторов зависимостей ChartSeriesCandlestick */
export type ChartSeriesCandlestickConstructors = {
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Candlestick geometry calculator constructor / Конструктор расчёта геометрии свечей */
  items: typeof ChartSeriesCandlestickItems
}

/**
 * Orchestrator class for financial OHLC candlestick chart series (ChartSeriesCandlestick).
 *
 * Класс-оркестратор для финансовых серий японских свечей OHLC (ChartSeriesCandlestick).
 */
export class ChartSeriesCandlestick extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesCandlestickComponents,
  ChartSeriesCandlestickEmits,
  ChartSeriesCandlestickSlots,
  ChartSeriesCandlestickProps,
  ChartSeriesCandlestickConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesCandlestickConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'candlestick',
                label: this.props.label,
                data: this.props.data,
                type: 'candlestick' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    items: {
      item: ChartSeriesCandlestickItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesCandlestick.
   *
   * Конструктор для ChartSeriesCandlestick.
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
    props: Readonly<ChartSeriesCandlestickProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesCandlestickComponents, ChartSeriesCandlestickProps>,
    slots?: ChartSeriesCandlestickSlots,
    emits?: ConstrEmit<ChartSeriesCandlestickEmits>,
    constructors?: Partial<ChartSeriesCandlestickConstructors>,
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
            this.props.candleStyle,
            this.props.maxSize,
            this.props.wickWidth,
            this.props.borderRadius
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
    return this.props.name ?? 'candlestick'
  }

  /**
   * Returns palette CSS classes for an individual candle group.
   *
   * Возвращает CSS-классы палитры для отдельной свечи.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Synchronizes inline slot-composed candlestick series registration with parent Chart context.
   *
   * Синхронизирует регистрацию вложенной серии свечей с родительским контекстом Chart.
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
      type: 'candlestick',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        palettePositive: this.props.palettePositive,
        paletteNegative: this.props.paletteNegative,
        candleStyle: this.props.candleStyle,
        maxSize: this.props.maxSize,
        wickWidth: this.props.wickWidth,
        borderRadius: this.props.borderRadius
      }
    })
  }
}
