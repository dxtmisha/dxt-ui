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
import { ChartSeriesLollipopItems } from './ChartSeriesLollipopItems'
import { ChartSeriesLollipopLabels } from './ChartSeriesLollipopLabels'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesLollipopProps } from './props'
import type {
  ChartSeriesLollipopComponents,
  ChartSeriesLollipopEmits,
  ChartSeriesLollipopSlots
} from './types'

/** ChartSeriesLollipop dependency constructors type / Тип конструкторов зависимостей ChartSeriesLollipop */
export type ChartSeriesLollipopConstructors = {
  /** Shared chart context adapter constructor / Конструктор адаптера общего контекста графика */
  context: typeof ChartContextInclude
  /** Lollipop and dumbbell geometry calculator constructor / Конструктор расчёта элементов lollipop и dumbbell */
  items: typeof ChartSeriesLollipopItems
  /** Positioned labels calculator constructor / Конструктор позиционированных подписей */
  labels: typeof ChartSeriesLollipopLabels
}

/**
 * Orchestrator class for lollipop and dumbbell chart series (ChartSeriesLollipop).
 *
 * Класс-оркестратор для серий lollipop и dumbbell (ChartSeriesLollipop).
 */
export class ChartSeriesLollipop extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesLollipopComponents,
  ChartSeriesLollipopEmits,
  ChartSeriesLollipopSlots,
  ChartSeriesLollipopProps,
  ChartSeriesLollipopConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesLollipopConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'lollipop',
                label: this.props.label,
                data: this.props.data,
                type: 'lollipop' as const,
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    items: {
      item: ChartSeriesLollipopItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    labels: {
      item: ChartSeriesLollipopLabels,
      parameters: () => [
        this.props,
        () => this.i('items')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesLollipop.
   *
   * Конструктор для ChartSeriesLollipop.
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
    props: Readonly<ChartSeriesLollipopProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesLollipopComponents, ChartSeriesLollipopProps>,
    slots?: ChartSeriesLollipopSlots,
    emits?: ConstrEmit<ChartSeriesLollipopEmits>,
    constructors?: Partial<ChartSeriesLollipopConstructors>,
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
            this.props.pointStyle,
            this.props.pointSize,
            this.props.stemWidth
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
   * CSS custom property name for horizontal coordinate.
   *
   * Имя CSS-переменной горизонтальной координаты.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleX(): string {
    return this.naming.getStyle('x')
  }

  /**
   * CSS custom property name for vertical coordinate.
   *
   * Имя CSS-переменной вертикальной координаты.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleY(): string {
    return this.naming.getStyle('y')
  }

  /**
   * CSS custom property name for marker diameter.
   *
   * Имя CSS-переменной диаметра маркера.
   * @returns CSS custom property name / имя CSS-переменной
   */
  get styleSize(): string {
    return this.naming.getStyle('size')
  }

  /**
   * Returns palette CSS classes for an individual stem, marker, or label element.
   *
   * Возвращает CSS-классы палитры для отдельной ножки, маркера или подписи.
   * @param palette optional palette name / необязательное название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Synchronizes inline slot-composed lollipop series registration with parent Chart context.
   *
   * Синхронизирует регистрацию вложенной серии lollipop с родительским контекстом Chart.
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
      name: this.props.name ?? 'lollipop',
      label: this.props.label,
      data: this.props.data,
      type: 'lollipop',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        pointStyle: this.props.pointStyle,
        pointSize: this.props.pointSize,
        stemWidth: this.props.stemWidth
      }
    })
  }
}
