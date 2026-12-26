import type { Ref } from 'vue'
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
import { ChartAxisItems } from './ChartAxisItems'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartAxisProps } from './props'
import type { ChartAxisComponents, ChartAxisEmits, ChartAxisSlots } from './types'

/** ChartAxis dependency constructors type / Тип конструкторов зависимостей ChartAxis */
export type ChartAxisConstructors = {
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
  /** Axis items formatter constructor / Конструктор форматтера элементов оси */
  items: typeof ChartAxisItems
}

/**
 * Orchestrator class for the ChartAxis constructor.
 * Coordinates X and Y axis tick label formatting and positioning from props or injected Chart context.
 *
 * Класс-оркестратор для конструктора ChartAxis.
 * Координирует форматирование и позиционирование подписей осей X и Y из props или инжектированного контекста Chart.
 */
export class ChartAxis extends DesignLogicAbstract<
  HTMLDivElement,
  ChartAxisComponents,
  ChartAxisEmits,
  ChartAxisSlots,
  ChartAxisProps,
  ChartAxisConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartAxisConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props
      ]
    },
    items: {
      item: ChartAxisItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartAxis.
   * Eagerly instantiates ChartContextInclude during setup so Vue `inject` captures ancestor Chart context.
   *
   * Конструктор для ChartAxis.
   * Немедленно инициализирует ChartContextInclude во время setup, чтобы Vue `inject` захватил родительский контекст Chart.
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
    props: Readonly<ChartAxisProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartAxisComponents, ChartAxisProps>,
    slots?: ChartAxisSlots,
    emits?: ConstrEmit<ChartAxisEmits>,
    constructors?: Partial<ChartAxisConstructors>,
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

    this.i('context')
  }

  /**
   * ARIA attributes marking the axis ticks as presentational unless labeled externally.
   *
   * ARIA-атрибуты, помечающие подписи осей как вспомогательные.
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
   * Dynamic modifier class for `_class: false` axis prop.
   *
   * Динамический класс модификатора для свойства axis с `_class: false`.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('axis', this.i('items').getAxis())]: true
    }
  }

  /**
   * Returns CSS custom property name for tick positioning.
   *
   * Возвращает имя пользовательского CSS-свойства для позиционирования деления.
   * @returns CSS custom property name / имя пользовательского CSS-свойства
   */
  get positionStyleName(): string {
    return this.naming.getStyle('position')
  }
}
