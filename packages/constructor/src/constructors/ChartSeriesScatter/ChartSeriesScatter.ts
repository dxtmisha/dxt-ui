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
import { ChartSeriesScatterLabels } from './ChartSeriesScatterLabels'
import { ChartSeriesScatterPoints } from './ChartSeriesScatterPoints'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartScatterPointShape } from '../../types/chartTypes'
import type { ChartSeriesScatterProps } from './props'
import type {
  ChartSeriesScatterComponents,
  ChartSeriesScatterEmits,
  ChartSeriesScatterSlots
} from './types'

/** ChartSeriesScatter dependency constructors type / Тип конструкторов зависимостей ChartSeriesScatter */
export type ChartSeriesScatterConstructors = {
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Positioned labels calculator constructor / Конструктор позиционированных подписей */
  labels: typeof ChartSeriesScatterLabels
  /** Scatter/bubble points calculator constructor / Конструктор расчёта точек и пузырьков */
  points: typeof ChartSeriesScatterPoints
}

/**
 * Orchestrator class for scatter and bubble chart series (ChartSeriesScatter).
 *
 * Класс-оркестратор для точечных и пузырьковых серий графика (ChartSeriesScatter).
 */
export class ChartSeriesScatter extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesScatterComponents,
  ChartSeriesScatterEmits,
  ChartSeriesScatterSlots,
  ChartSeriesScatterProps,
  ChartSeriesScatterConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesScatterConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'scatter',
                label: this.props.label,
                data: this.props.data,
                type: 'scatter' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    labels: {
      item: ChartSeriesScatterLabels,
      parameters: () => [
        this.props,
        () => this.i('points')
      ]
    },
    points: {
      item: ChartSeriesScatterPoints,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesScatter.
   * Eagerly instantiates `context` during setup so Vue `inject()` executes inside active setup.
   *
   * Конструктор для ChartSeriesScatter.
   * Инициализирует `context` во время setup, чтобы `inject()` вызывался внутри активного setup.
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
    props: Readonly<ChartSeriesScatterProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesScatterComponents, ChartSeriesScatterProps>,
    slots?: ChartSeriesScatterSlots,
    emits?: ConstrEmit<ChartSeriesScatterEmits>,
    constructors?: Partial<ChartSeriesScatterConstructors>,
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
            this.props.shape,
            this.props.pointStyle,
            this.props.showTrendLine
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
   * Dynamic palette classes for the series container.
   *
   * Динамические классы палитры для контейнера серии.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), this.props.palette)
  }

  /**
   * CSS custom property name for point horizontal coordinate.
   *
   * Имя CSS-переменной горизонтальной координаты точки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleX(): string {
    return this.naming.getStyle('x')
  }

  /**
   * CSS custom property name for point vertical coordinate.
   *
   * Имя CSS-переменной вертикальной координаты точки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleY(): string {
    return this.naming.getStyle('y')
  }

  /**
   * CSS custom property name for point marker diameter.
   *
   * Имя CSS-переменной диаметра маркера точки.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleSize(): string {
    return this.naming.getStyle('size')
  }

  /**
   * Returns palette CSS classes for an individual marker or label element.
   *
   * Возвращает CSS-классы палитры для отдельного маркера или подписи.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Returns active marker geometric shape.
   *
   * Возвращает активную геометрическую форму маркера.
   * @returns marker shape / форма маркера
   */
  getShape(): ChartScatterPointShape {
    return this.props.shape ?? 'circle'
  }

  /**
   * Synchronizes inline slot-composed scatter series registration with the parent Chart context.
   *
   * Синхронизирует регистрацию вложенной точечной серии с родительским контекстом Chart.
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
      name: this.props.name ?? 'scatter',
      label: this.props.label,
      data: this.props.data,
      type: 'scatter',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        shape: this.props.shape,
        pointStyle: this.props.pointStyle,
        showTrendLine: this.props.showTrendLine
      }
    })
  }
}
