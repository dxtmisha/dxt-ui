import { getCurrentScope, watch, type Ref } from 'vue'
import { isNumber } from '@dxtmisha/functional-basic'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type ConstrStyles,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartSeriesBarConnectors } from './ChartSeriesBarConnectors'
import { ChartSeriesBarGradient } from './ChartSeriesBarGradient'
import { ChartSeriesBarItems } from './ChartSeriesBarItems'
import { ChartSeriesBarLabels } from './ChartSeriesBarLabels'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartSeriesBarProps } from './props'
import type { ChartSeriesBarComponents, ChartSeriesBarEmits, ChartSeriesBarSlots } from './types'

/** ChartSeriesBar dependency constructors type / Тип конструкторов зависимостей ChartSeriesBar */
export type ChartSeriesBarConstructors = {
  /** Connector trapezoid calculator constructor / Конструктор калькулятора соединительных трапеций */
  connectors: typeof ChartSeriesBarConnectors
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
  /** SVG gradient manager constructor / Конструктор менеджера SVG-градиентов */
  gradient: typeof ChartSeriesBarGradient
  /** Bar geometry calculator constructor / Конструктор калькулятора геометрии столбцов */
  items: typeof ChartSeriesBarItems
  /** Bar labels calculator constructor / Конструктор калькулятора подписей столбцов */
  labels: typeof ChartSeriesBarLabels
}

/**
 * Orchestrator class for the ChartSeriesBar constructor.
 * Supports standalone props mode and composed provide/inject mode inside Chart.
 *
 * Класс-оркестратор для конструктора ChartSeriesBar.
 * Поддерживает автономный режим через props и композицию через provide/inject внутри Chart.
 */
export class ChartSeriesBar extends DesignLogicAbstract<
  HTMLDivElement,
  ChartSeriesBarComponents,
  ChartSeriesBarEmits,
  ChartSeriesBarSlots,
  ChartSeriesBarProps,
  ChartSeriesBarConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartSeriesBarConstructors> = {
    connectors: {
      item: ChartSeriesBarConnectors,
      canCreate: () => ChartSeriesBarConnectors.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        () => this.i('context'),
        () => this.i('items')
      ]
    },
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props,
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'bar',
                label: this.props.label,
                data: this.props.data,
                type: 'bar',
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    gradient: {
      item: ChartSeriesBarGradient,
      canCreate: () => ChartSeriesBarGradient.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    items: {
      item: ChartSeriesBarItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    },
    labels: {
      item: ChartSeriesBarLabels,
      parameters: () => [
        this.props,
        () => this.i('context'),
        () => this.i('items')
      ]
    }
  }

  /**
   * Constructor for ChartSeriesBar.
   * Eagerly captures ancestor Chart context, activates element hit-testing, and registers inline series data.
   *
   * Конструктор для ChartSeriesBar.
   * Немедленно захватывает контекст Chart, активирует поиск фокуса по элементам и регистрирует серию.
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
    props: Readonly<ChartSeriesBarProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartSeriesBarComponents, ChartSeriesBarProps>,
    slots?: ChartSeriesBarSlots,
    emits?: ConstrEmit<ChartSeriesBarEmits>,
    constructors?: Partial<ChartSeriesBarConstructors>,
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

    context.activateFocusByElement()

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
            this.props.barStyle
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
   * Dynamic classes for direction and palette.
   *
   * Динамические классы для направления и палитры.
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
   * Dynamic CSS custom properties driving bar sizing, grouping offsets, and spacing.
   *
   * Динамические пользовательские CSS-свойства для расчёта размеров и позиционирования столбцов.
   * @returns styles map / карта стилей
   */
  get styles(): ConstrStyles {
    const context = this.i('context')
    const items = this.i('items')
    const isAxisX = context.getDirection() === 'x'
    const maxSize = isNumber(this.props.maxSize)
      ? `${this.props.maxSize}px`
      : this.props.maxSize

    const styles: ConstrStyles = {
      [this.naming.getStyle('resolution')]: String(context.getResolution()),
      [this.naming.getStyle('padding')]: isAxisX ? context.getPaddingSizeX() : context.getPaddingSizeY(),
      [this.naming.getStyle('slotCount')]: String(items.slotCount),
      [this.naming.getStyle('seriesCount')]: String(this.props.overlaid ? 1 : items.seriesCount),
      [this.naming.getStyle('seriesPosition')]: String(this.props.overlaid ? 0 : items.seriesPosition)
    }

    if (maxSize !== undefined) {
      styles[this.naming.getStyle('maxSize')] = maxSize
    }

    return styles
  }

  /**
   * Checks whether full-axis background tracks should be rendered behind bars.
   *
   * Проверяет, нужно ли отображать фоновые дорожки за столбцами.
   * @returns true when tracks should render / true при включённой фоновой дорожке
   */
  isShowTrack(): boolean {
    if (!this.props.showTrack) {
      return false
    }

    return !this.props.overlaid || this.i('items').seriesPosition === 0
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
      name: this.props.name ?? 'bar',
      label: this.props.label,
      data: this.props.data,
      type: 'bar',
      direction: this.props.direction,
      palette: this.props.palette,
      attrs: {
        barStyle: this.props.barStyle
      }
    })
  }
}
