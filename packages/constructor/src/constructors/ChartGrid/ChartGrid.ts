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
import { ChartGridLines } from './ChartGridLines'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartGridProps } from './props'
import type { ChartGridComponents, ChartGridEmits, ChartGridSlots } from './types'

/** ChartGrid dependency constructors type / Тип конструкторов зависимостей ChartGrid */
export type ChartGridConstructors = {
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
  /** Grid line calculator constructor / Конструктор калькулятора линий сетки */
  lines: typeof ChartGridLines
}

/**
 * Orchestrator class for the ChartGrid constructor.
 * Renders background vertical and horizontal SVG grid lines driven by props or injected Chart context.
 *
 * Класс-оркестратор для конструктора ChartGrid.
 * Управляет фоновыми вертикальными и горизонтальными линиями SVG-сетки через props или инжектированный контекст Chart.
 */
export class ChartGrid extends DesignLogicAbstract<
  HTMLDivElement,
  ChartGridComponents,
  ChartGridEmits,
  ChartGridSlots,
  ChartGridProps,
  ChartGridConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartGridConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props
      ]
    },
    lines: {
      item: ChartGridLines,
      parameters: () => [
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartGrid.
   * Eagerly instantiates ChartContextInclude during setup so Vue `inject` captures ancestor Chart context.
   *
   * Конструктор для ChartGrid.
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
    props: Readonly<ChartGridProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartGridComponents, ChartGridProps>,
    slots?: ChartGridSlots,
    emits?: ConstrEmit<ChartGridEmits>,
    constructors?: Partial<ChartGridConstructors>,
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
   * Decorative ARIA attributes hiding grid lines from screen readers.
   *
   * Декоративные ARIA-атрибуты, скрывающие линии сетки от скринридеров.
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
   * Dynamic classes merging explicit props and injected chart context for `_class: false` modifiers.
   *
   * Динамические классы, объединяющие явные пропсы и инжектированный контекст для модификаторов с `_class: false`.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    const context = this.i('context')

    return {
      [this.naming.getStatusClass('dasharray')]: context.isDasharray(),
      [this.naming.getStatusClass('directionLineLower')]: context.isDirectionLineLower()
    }
  }
}
