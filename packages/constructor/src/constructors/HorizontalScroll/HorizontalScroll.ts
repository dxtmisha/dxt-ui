import { type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { ScrollToXInclude } from '../../classes/ScrollToXInclude'

import { HorizontalScrollSelected } from './HorizontalScrollSelected'

import type { HorizontalScrollControlItem } from './basicTypes'
import type {
  HorizontalScrollComponents,
  HorizontalScrollEmits,
  HorizontalScrollExpose,
  HorizontalScrollSlots
} from './types'
import type { HorizontalScrollProps } from './props'

/** HorizontalScroll dependency constructors type / Тип конструкторов зависимостей HorizontalScroll */
export type HorizontalScrollConstructors = {
  /** Scroll helper constructor / Конструктор помощника прокрутки */
  scroll: typeof ScrollToXInclude
  /** Selected item scroll helper constructor / Конструктор помощника прокрутки к выбранному элементу */
  selected: typeof HorizontalScrollSelected
}

/**
 * Class representing the business logic and scroll synchronization of the HorizontalScroll component.
 * It manages DOM events and smooth horizontal scrolling coordinates for active children.
 *
 * Класс, представляющий бизнес-логику и синхронизацию прокрутки компонента HorizontalScroll.
 * Управляет DOM-событиями и координатами плавной горизонтальной прокрутки для активных дочерних элементов.
 */
export class HorizontalScroll extends DesignLogicAbstract<
  HTMLDivElement,
  HorizontalScrollComponents,
  HorizontalScrollEmits,
  HorizontalScrollSlots,
  HorizontalScrollProps,
  HorizontalScrollConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<HorizontalScrollConstructors> = {
    scroll: {
      item: ScrollToXInclude,
      parameters: () => [this.element]
    },
    selected: {
      item: HorizontalScrollSelected,
      conditions: () => true,
      parameters: () => [
        this.element,
        this.naming
      ]
    }
  }

  /**
   * Constructor for HorizontalScroll.
   *
   * Конструктор для HorizontalScroll.
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors dependency injection overrides object / объект переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<HorizontalScrollProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<HorizontalScrollComponents, HorizontalScrollProps>,
    slots?: HorizontalScrollSlots,
    emits?: ConstrEmit<HorizontalScrollEmits>,
    constructors?: Partial<HorizontalScrollConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )
  }

  /**
   * Returns exposed properties and methods.
   *
   * Возвращает открытые свойства и методы.
   * @returns exposed API object / объект открытого API
   */
  get expose(): HorizontalScrollExpose {
    return {
      getElement: () => this.element.value,
      toSelected: () => this.i('selected').to()
    }
  }

  /**
   * Returns data for managing slot data.
   *
   * Возвращает данные для управления данными слота.
   * @returns slot control data / данные управления слотом
   */
  get slotData(): HorizontalScrollControlItem {
    const classItem = this.naming.getSubClass('item')

    return {
      classItem,
      classItemSelected: HorizontalScrollSelected.getClassName(this.naming),
      binds: {
        class: classItem
      }
    }
  }

  /**
   * Returns HTML tag for the scroll element.
   *
   * Возвращает HTML-тег для элемента прокрутки.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag || 'div'
  }
}
