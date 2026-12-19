import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { SelectableArea } from './SelectableArea'

import type { SelectableAreaPropsBasic } from './props'
import type {
  SelectableAreaClasses,
  SelectableAreaComponents,
  SelectableAreaEmits,
  SelectableAreaExpose,
  SelectableAreaSlots
} from './types'

/**
 * Design class for SelectableArea component.
 * Provides rendering, class management and basic component functionality.
 *
 * Класс дизайна для компонента SelectableArea.
 * Обеспечивает рендеринг, управление классами и базовую функциональность компонента.
 * @template COMP Connected components map / Карта подключенных компонентов
 * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P Input properties interface / Интерфейс входных свойств
 */
export class SelectableAreaDesign<
  COMP extends SelectableAreaComponents,
  EXPOSE extends SelectableAreaExpose,
  CLASSES extends SelectableAreaClasses,
  P extends SelectableAreaPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SelectableAreaEmits,
    EXPOSE,
    SelectableAreaSlots,
    CLASSES,
    P
  > {
  /** Orchestrator item / Элемент оркестратора */
  protected readonly item: SelectableArea

  /**
   * Constructor.
   *
   * Конструктор.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SelectableAreaEmits, P>,
    ItemConstructor: typeof SelectableArea = SelectableArea
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the decorative square selection overlay element.
   *
   * Рендерит декоративный элемент-квадрат выделения.
   * @returns square placeholder node / узел квадрата
   */
  readonly renderSquare = (): VNode => {
    return h('div', {
      ref: this.item.i('square').squareElement,
      class: this.classes?.value.square,
      ...AriaStaticInclude.hidden()
    })
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns classes object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        square: this.naming.getSubClass('square')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / экспортируемые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      reset: () => this.item.i('item').reset(),
      setSelected: this.item.setSelected
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered node / отрендеренный узел
   */
  protected initRender(): VNode {
    const children: VNode[] = []

    this.initSlot('default', children, this.item.slotData)
    children.push(this.renderSquare())

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
