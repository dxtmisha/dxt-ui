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
import { ChartReferenceLineItems } from './ChartReferenceLineItems'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartReferenceLineProps } from './props'
import type { ChartReferenceLineComponents, ChartReferenceLineEmits, ChartReferenceLineSlots } from './types'

/** ChartReferenceLine dependency constructors type / Тип конструкторов зависимостей ChartReferenceLine */
export type ChartReferenceLineConstructors = {
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
  /** Guideline items calculator constructor / Конструктор калькулятора направляющих линий */
  items: typeof ChartReferenceLineItems
}

/**
 * Orchestrator class for the ChartReferenceLine constructor.
 * Renders reference threshold lines with optional badge labels.
 *
 * Класс-оркестратор для конструктора ChartReferenceLine.
 * Управляет пороговыми линиями-направляющими с необязательными подписями.
 */
export class ChartReferenceLine extends DesignLogicAbstract<
  HTMLDivElement,
  ChartReferenceLineComponents,
  ChartReferenceLineEmits,
  ChartReferenceLineSlots,
  ChartReferenceLineProps,
  ChartReferenceLineConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartReferenceLineConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => ({
          ...this.props,
          labelVisibility: undefined
        }),
        {
          getSeriesList: () => this.props.data
            ? [{
                name: this.props.name ?? 'reference',
                label: this.props.label,
                data: this.props.data,
                type: 'reference',
                direction: this.props.direction,
                palette: this.props.palette
              }]
            : []
        }
      ]
    },
    items: {
      item: ChartReferenceLineItems,
      parameters: () => [
        this.props,
        () => this.i('context')
      ]
    }
  }

  /**
   * Constructor for ChartReferenceLine.
   * Eagerly captures ancestor Chart context and registers inline series data synchronously.
   *
   * Конструктор для ChartReferenceLine.
   * Немедленно захватывает контекст Chart и синхронно регистрирует данные серии.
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
    props: Readonly<ChartReferenceLineProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartReferenceLineComponents, ChartReferenceLineProps>,
    slots?: ChartReferenceLineSlots,
    emits?: ConstrEmit<ChartReferenceLineEmits>,
    constructors?: Partial<ChartReferenceLineConstructors>,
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
            this.props.palette
          ],
          () => this.syncSeries()
        )
      }
    }
  }

  /**
   * ARIA attributes marking decorative threshold lines.
   *
   * ARIA-атрибуты для декоративных линий-направляющих.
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
   * Dynamic palette classes for the guideline root.
   *
   * Динамические классы палитры для корневого элемента.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), this.props.palette)
  }

  /**
   * CSS custom property name for Y guideline position.
   *
   * Имя пользовательского CSS-свойства для позиции линии по оси Y.
   * @returns CSS custom property name / имя пользовательского CSS-свойства
   */
  get stylePositionY(): string {
    return this.naming.getStyle('y')
  }

  /**
   * Registers or updates this guideline series in ancestor Chart context.
   *
   * Регистрирует или обновляет серию направляющих в родительском контексте Chart.
   */
  protected syncSeries(): void {
    const context = this.i('context')

    if (this.props.data === undefined) {
      context.unregisterSeries()
      return
    }

    context.registerSeries({
      name: this.props.name ?? 'reference',
      label: this.props.label,
      data: this.props.data,
      type: 'reference',
      direction: this.props.direction,
      palette: this.props.palette
    })
  }
}
