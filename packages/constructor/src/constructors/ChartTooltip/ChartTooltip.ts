import type { Ref } from 'vue'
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

import type { AriaList } from '../../types/ariaTypes'
import type { ChartAxisDirection, ChartTooltipItem } from '../../types/chartTypes'
import type { ChartTooltipProps } from './props'
import type { ChartTooltipComponents, ChartTooltipEmits, ChartTooltipSlots } from './types'

/** ChartTooltip dependency constructors type / Тип конструкторов зависимостей ChartTooltip */
export type ChartTooltipConstructors = {
  /** Shared chart context resolver constructor / Конструктор резолвера общего контекста графика */
  context: typeof ChartContextInclude
}

/**
 * Orchestrator class for the ChartTooltip constructor.
 * Displays reactive floating focus values supplied via props or injected Chart context without teleport hacks.
 *
 * Класс-оркестратор для конструктора ChartTooltip.
 * Отображает реактивные значения фокуса из props или инжектированного контекста Chart без teleport.
 */
export class ChartTooltip extends DesignLogicAbstract<
  HTMLDivElement,
  ChartTooltipComponents,
  ChartTooltipEmits,
  ChartTooltipSlots,
  ChartTooltipProps,
  ChartTooltipConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartTooltipConstructors> = {
    context: {
      item: ChartContextInclude,
      parameters: () => [
        () => this.props
      ]
    }
  }

  /**
   * Constructor for ChartTooltip.
   * Eagerly instantiates ChartContextInclude during setup so Vue `inject` captures ancestor Chart context.
   *
   * Конструктор для ChartTooltip.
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
    props: Readonly<ChartTooltipProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartTooltipComponents, ChartTooltipProps>,
    slots?: ChartTooltipSlots,
    emits?: ConstrEmit<ChartTooltipEmits>,
    constructors?: Partial<ChartTooltipConstructors>,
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
   * Live-region ARIA attributes announcing focused chart values.
   *
   * ARIA-атрибуты живой области для озвучивания активного значения графика.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('status'),
      ...AriaStaticInclude.live('polite'),
      ...AriaStaticInclude.atomic(true)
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
   * Dynamic modifier classes for open state and axis direction.
   *
   * Динамические классы модификаторов для состояния открытия и направления оси.
   * @returns class map / карта классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('open')]: this.isOpen(),
      [this.naming.getStatusClass('direction', this.direction)]: true
    }
  }

  /**
   * Effective axis direction.
   *
   * Итоговое направление оси.
   * @returns axis direction / направление оси
   */
  get direction(): ChartAxisDirection {
    return this.props.direction ?? this.i('context').getDirection()
  }

  /**
   * Effective tooltip entries from props or injected context.
   *
   * Итоговые элементы подсказки из props или контекста.
   * @returns tooltip item list / список элементов подсказки
   */
  get items(): readonly ChartTooltipItem[] {
    return this.props.items ?? this.i('context').getTooltipItems()
  }

  /**
   * Effective horizontal position in pixels.
   *
   * Итоговая горизонтальная позиция в пикселях.
   * @returns X coordinate or undefined / координата X или undefined
   */
  get positionX(): number | undefined {
    const value = this.props.x ?? this.i('context').getTooltipPosition()?.x

    return typeof value === 'number' && Number.isFinite(value) ? value : undefined
  }

  /**
   * Effective vertical position in pixels.
   *
   * Итоговая вертикальная позиция в пикселях.
   * @returns Y coordinate or undefined / координата Y или undefined
   */
  get positionY(): number | undefined {
    const value = this.props.y ?? this.i('context').getTooltipPosition()?.y

    return typeof value === 'number' && Number.isFinite(value) ? value : undefined
  }

  /**
   * Dynamic CSS custom properties positioning the tooltip body.
   *
   * Динамические пользовательские CSS-свойства для позиционирования тела подсказки.
   * @returns styles map / карта стилей
   */
  get styles(): ConstrStyles {
    return {
      [this.naming.getStyle('x')]: `${this.positionX ?? 0}px`,
      [this.naming.getStyle('y')]: `${this.positionY ?? 0}px`
    }
  }

  /**
   * Checks whether tooltip popup is currently visible.
   *
   * Проверяет, видимо ли окно подсказки.
   * @returns true if tooltip is visible / true, если подсказка видима
   */
  isOpen(): boolean {
    const context = this.i('context')
    const disabled = this.props.disabled ?? context.isDisabled()

    if (disabled) {
      return false
    }

    if (this.props.open !== undefined) {
      return Boolean(this.props.open)
    }

    if (!context.isShowTooltip()) {
      return false
    }

    return this.positionX !== undefined
      && this.positionY !== undefined
      && (this.items.length > 0 || Boolean(this.slots?.default))
  }

  /**
   * Returns palette CSS classes for a tooltip entry dot.
   *
   * Возвращает CSS-классы палитры для индикатора элемента подсказки.
   * @param palette palette name / название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }
}
