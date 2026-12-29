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
import { TextInclude } from '../../classes/TextInclude'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartLegendItem } from '../../types/chartTypes'
import type { ChartLegendProps } from './props'
import type { ChartLegendComponents, ChartLegendEmits, ChartLegendSlots } from './types'

/** ChartLegend dependency constructors type / Тип конструкторов зависимостей ChartLegend */
export type ChartLegendConstructors = {
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
  /** Localized text resolver constructor / Конструктор резолвера локализованных текстов */
  text: typeof TextInclude
}

/**
 * Orchestrator class for the ChartLegend constructor.
 * Renders accessible legend items sourced from explicit props or injected Chart context.
 *
 * Класс-оркестратор для конструктора ChartLegend.
 * Отображает доступные элементы легенды из явных props или инжектированного контекста Chart.
 */
export class ChartLegend extends DesignLogicAbstract<
  HTMLUListElement,
  ChartLegendComponents,
  ChartLegendEmits,
  ChartLegendSlots,
  ChartLegendProps,
  ChartLegendConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartLegendConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => ({})
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for ChartLegend.
   * Eagerly instantiates ChartContextInclude during setup so Vue `inject` captures ancestor Chart context.
   *
   * Конструктор для ChartLegend.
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
    props: Readonly<ChartLegendProps>,
    element: Ref<HTMLUListElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartLegendComponents, ChartLegendProps>,
    slots?: ChartLegendSlots,
    emits?: ConstrEmit<ChartLegendEmits>,
    constructors?: Partial<ChartLegendConstructors>,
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
   * Accessible list ARIA attributes for the legend container.
   *
   * Доступные ARIA-атрибуты списка для контейнера легенды.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('list'),
      ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').chartLegend)
    }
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
   * Effective legend entries from explicit props or injected Chart context.
   *
   * Итоговые элементы легенды из props или контекста.
   * @returns legend item list / список элементов легенды
   */
  get items(): readonly ChartLegendItem[] {
    return this.props.items ?? this.i('context').getLegendItems()
  }

  /**
   * Returns palette CSS classes for a legend item indicator.
   *
   * Возвращает CSS-классы палитры для индикатора элемента легенды.
   * @param palette palette name / название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }

  /**
   * Emits the select event when a legend entry is activated.
   *
   * Вызывает событие select при выборе элемента легенды.
   * @param entry selected legend item / выбранный элемент легенды
   */
  readonly onSelect = (entry: ChartLegendItem): void => {
    this.emits?.('select', entry)
  }
}
