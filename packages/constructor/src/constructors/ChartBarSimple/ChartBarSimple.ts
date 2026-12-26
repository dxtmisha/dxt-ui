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
import { ChartBarSimpleData } from './ChartBarSimpleData'
import { ChartBarSimpleSize } from './ChartBarSimpleSize'

import type { AriaList } from '../../types/ariaTypes'
import type { ChartBarSimpleProps } from './props'
import type { ChartBarSimpleComponents, ChartBarSimpleEmits, ChartBarSimpleSlots } from './types'

/** ChartBarSimple dependency constructors type / Тип конструкторов зависимостей ChartBarSimple */
export type ChartBarSimpleConstructors = {
  /** Data processing and collapsing constructor / Конструктор обработки и сворачивания данных */
  data: typeof ChartBarSimpleData
  /** Responsive container width tracker constructor / Конструктор отслеживания ширины контейнера */
  size: typeof ChartBarSimpleSize
}

/**
 * Standalone orchestrator class for the lightweight HTML/flex proportional bar chart (ChartBarSimple).
 *
 * Автономный класс-оркестратор для упрощённой HTML/flex столбчатой диаграммы (ChartBarSimple).
 */
export class ChartBarSimple extends DesignLogicAbstract<
  HTMLDivElement,
  ChartBarSimpleComponents,
  ChartBarSimpleEmits,
  ChartBarSimpleSlots,
  ChartBarSimpleProps,
  ChartBarSimpleConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChartBarSimpleConstructors> = {
    data: {
      item: ChartBarSimpleData,
      parameters: () => [
        this.props,
        () => this.i('size')
      ]
    },
    size: {
      item: ChartBarSimpleSize,
      parameters: () => [
        this.props,
        this.element
      ]
    }
  }

  /**
   * Constructor for ChartBarSimple.
   * Starts responsive container width observation during setup.
   *
   * Конструктор для ChartBarSimple.
   * Запускает отслеживание ширины контейнера во время setup.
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
    props: Readonly<ChartBarSimpleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<ChartBarSimpleComponents, ChartBarSimpleProps>,
    slots?: ChartBarSimpleSlots,
    emits?: ConstrEmit<ChartBarSimpleEmits>,
    constructors?: Partial<ChartBarSimpleConstructors>,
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

    this.i('size')
  }

  /**
   * Semantic ARIA attributes for the standalone proportional bar chart.
   *
   * Семантические ARIA-атрибуты для автономной столбчатой диаграммы.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('figure'),
      ...AriaStaticInclude.label(this.props.ariaLabel)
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
   * CSS custom property name for item relative height.
   *
   * Имя пользовательского CSS-свойства для относительной высоты столбца.
   * @returns CSS custom property name / имя пользовательского CSS-свойства
   */
  get styleHeight(): string {
    return this.naming.getStyle('height')
  }

  /**
   * Returns palette CSS classes for a bar item.
   *
   * Возвращает CSS-классы палитры для элемента столбца.
   * @param palette palette name / название палитры
   * @returns palette class map / карта классов палитры
   */
  getPaletteClasses(palette?: string): ConstrClassObject {
    return ChartContextInclude.getPaletteClasses(this.naming.getDesign(), palette)
  }
}
