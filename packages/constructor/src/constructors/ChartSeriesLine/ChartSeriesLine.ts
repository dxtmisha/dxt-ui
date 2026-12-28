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
import { ChartSeriesLineGradient } from './ChartSeriesLineGradient'
import { ChartSeriesLineLabels } from './ChartSeriesLineLabels'
import { ChartSeriesLinePath } from './ChartSeriesLinePath'
import { ChartSeriesLinePoints } from './ChartSeriesLinePoints'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesLineProps } from './props'
import type { ChartSeriesLineComponents, ChartSeriesLineEmits, ChartSeriesLineSlots } from './types'

/** ChartSeriesLine dependency constructors type / Тип конструкторов зависимостей ChartSeriesLine */
export type ChartSeriesLineConstructors = {
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
  /** SVG gradient manager constructor / Конструктор менеджера SVG-градиентов */
  gradient: typeof ChartSeriesLineGradient
  /** Value labels calculator constructor / Конструктор калькулятора подписей значений */
  labels: typeof ChartSeriesLineLabels
  /** Line path calculator constructor / Конструктор калькулятора пути линии */
  path: typeof ChartSeriesLinePath
  /** Points calculator constructor / Конструктор калькулятора точек */
  points: typeof ChartSeriesLinePoints
}

/**
 * Orchestrator class for the ChartSeriesLine constructor.
 * Supports standalone usage via props and composed usage inside Chart via provide/inject.
 *
 * Класс-оркестратор для конструктора ChartSeriesLine.
 * Поддерживает автономное использование через props и композицию внутри Chart через provide/inject.
 */
export class ChartSeriesLine extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesLineComponents,
  ChartSeriesLineEmits,
  ChartSeriesLineSlots,
  ChartSeriesLineProps,
  ChartSeriesLineConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesLineConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'line',
                label: this.props.label,
                data: this.props.data,
                type: 'line',
                direction: this.props.direction,
                palette: this.props.palette,
                paletteGradient: this.props.paletteGradient
              }]
            : []
        }
      ]
    },
    gradient: {
      item: ChartSeriesLineGradient,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    labels: {
      item: ChartSeriesLineLabels,
      parameters: () => [
        this.props,
        () => this.i('path')
      ]
    },
    path: {
      item: ChartSeriesLinePath,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    points: {
      item: ChartSeriesLinePoints,
      parameters: () => [
        this.props,
        () => this.i('context'),
        () => this.i('path')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesLine.
   * Eagerly captures ancestor Chart context and registers inline slot-composed series data synchronously.
   *
   * Конструктор для ChartSeriesLine.
   * Немедленно захватывает контекст Chart и синхронно регистрирует серию, если данные переданы напрямую в слоте.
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
    props: Readonly<ChartSeriesLineProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesLineComponents, ChartSeriesLineProps>,
    slots?: ChartSeriesLineSlots,
    emits?: ConstrEmit<ChartSeriesLineEmits>,
    constructors?: Partial<ChartSeriesLineConstructors>,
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
            this.props.paletteGradient,
            this.props.areaStyle,
            this.props.showLine,
            this.props.curve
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
   * Decorative ARIA attributes (semantic summary lives on master Chart or wrapper).
   *
   * Декоративные ARIA-атрибуты.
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
   * Dynamic classes for empty state, direction, palette, and dense threshold.
   *
   * Динамические классы для пустого состояния, направления, палитры и порога плотности.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    const context = this.i('context')
    const path = this.i('path')
    const denseThreshold = context.getDenseThreshold()

    return {
      [this.naming.getStatusClass('empty')]: !path.hasPoints(),
      [this.naming.getStatusClass('direction', context.getDirection())]: true,
      [this.naming.getStatusClass('dense')]: denseThreshold > 0 && path.points.value.length >= denseThreshold,
      ...ChartContextInclude.getPaletteClasses(this.naming.getDesign(), this.props.palette)
    }
  }

  /**
   * Returns CSS custom property name for X coordinate of a point or label.
   *
   * Возвращает имя пользовательского CSS-свойства для координаты X.
   * @returns CSS custom property name / имя пользовательского CSS-свойства
   */
  get stylePointX(): string {
    return this.naming.getStyle('pointX')
  }

  /**
   * Returns CSS custom property name for Y coordinate of a point or label.
   *
   * Возвращает имя пользовательского CSS-свойства для координаты Y.
   * @returns CSS custom property name / имя пользовательского CSS-свойства
   */
  get stylePointY(): string {
    return this.naming.getStyle('pointY')
  }

  /**
   * Returns palette CSS classes for a gradient stop element.
   *
   * Возвращает CSS-классы палитры для точки остановки градиента.
   * @param palette palette name / название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Registers or updates this series definition inside the ancestor Chart context.
   *
   * Регистрирует или обновляет описание этой серии в родительском контексте Chart.
   */
  protected syncSeries(): void {
    const context = this.i('context')

    if (this.props.data === undefined) {
      context.unregisterSeries()
      return
    }

    context.registerSeries({
      name: this.props.name ?? 'line',
      label: this.props.label,
      data: this.props.data,
      type: 'line',
      direction: this.props.direction,
      palette: this.props.palette,
      paletteGradient: this.props.paletteGradient,
      attrs: {
        areaStyle: this.props.areaStyle,
        showLine: this.props.showLine,
        curve: this.props.curve
      }
    })
  }
}
