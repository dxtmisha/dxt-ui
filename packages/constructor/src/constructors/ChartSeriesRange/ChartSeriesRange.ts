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
import { getElementId } from '@dxtmisha/functional-basic'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartSeriesRangePath } from './ChartSeriesRangePath'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesRangeProps } from './props'
import type {
  ChartSeriesRangeComponents,
  ChartSeriesRangeEmits,
  ChartSeriesRangeSlots
} from './types'

/** ChartSeriesRange dependency constructors type / Тип конструкторов зависимостей ChartSeriesRange */
export type ChartSeriesRangeConstructors = {
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Range band SVG path calculator constructor / Конструктор расчёта SVG-пути полосы диапазона */
  path: typeof ChartSeriesRangePath
}

/**
 * Orchestrator class for range area / confidence band chart series (ChartSeriesRange).
 *
 * Класс-оркестратор для серий диапазонов и доверительных коридоров (ChartSeriesRange).
 */
export class ChartSeriesRange extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesRangeComponents,
  ChartSeriesRangeEmits,
  ChartSeriesRangeSlots,
  ChartSeriesRangeProps,
  ChartSeriesRangeConstructors
> {
  /** Unique SVG gradient identifier / Уникальный идентификатор SVG-градиента */
  readonly gradientId: string = `chart-range-gradient-${getElementId()}`

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesRangeConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'range',
                label: this.props.label,
                data: this.props.data,
                type: 'range' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    path: {
      item: ChartSeriesRangePath,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesRange.
   *
   * Конструктор для ChartSeriesRange.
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
    props: Readonly<ChartSeriesRangeProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesRangeComponents, ChartSeriesRangeProps>,
    slots?: ChartSeriesRangeSlots,
    emits?: ConstrEmit<ChartSeriesRangeEmits>,
    constructors?: Partial<ChartSeriesRangeConstructors>,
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
            this.props.areaStyle,
            this.props.lineStyle,
            this.props.curve,
            this.props.connectNulls,
            this.props.showBoundaries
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
   * Checks whether vertical gradient fill is active.
   *
   * Проверяет, активна ли градиентная заливка полосы.
   * @returns true if areaStyle is 'gradient' / true при areaStyle === 'gradient'
   */
  isGradient(): boolean {
    return this.props.areaStyle === 'gradient'
  }

  /**
   * Checks whether upper and lower boundary strokes should render.
   *
   * Проверяет, должны ли отображаться верхняя и нижняя границы полосы.
   * @returns true if boundary strokes are enabled / true при включённых границах
   */
  isShowBoundaries(): boolean {
    return Boolean(this.props.showBoundaries)
  }

  /**
   * Synchronizes inline slot-composed range series registration with parent Chart context.
   *
   * Синхронизирует регистрацию вложенной серии диапазона с родительским контекстом Chart.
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
      name: this.props.name ?? 'range',
      label: this.props.label,
      data: this.props.data,
      type: 'range',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        areaStyle: this.props.areaStyle,
        lineStyle: this.props.lineStyle,
        curve: this.props.curve,
        connectNulls: this.props.connectNulls,
        showBoundaries: this.props.showBoundaries
      }
    })
  }
}
