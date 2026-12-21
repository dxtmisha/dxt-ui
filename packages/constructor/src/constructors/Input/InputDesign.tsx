import type { ConstrOptions } from '@dxtmisha/functional'

import { Input, type InputConstructors } from './Input'
import { InputDesignAbstract } from './InputDesignAbstract'

import {
  type InputPropsBasic
} from './props'
import {
  type InputClasses,
  type InputComponents,
  type InputEmits,
  type InputExpose
} from './types'

/**
 * Design constructor class for the Input component.
 *
 * Класс конструктора дизайна для компонента Input.
 */
export class InputDesign<
  COMP extends InputComponents,
  EXPOSE extends InputExpose,
  CLASSES extends InputClasses,
  P extends InputPropsBasic
> extends InputDesignAbstract<COMP, InputEmits, EXPOSE, CLASSES, P, InputConstructors> {
  /** Input logic instance / Экземпляр логики Input */
  protected readonly item: Input

  /**
   * Constructor
   *
   * Конструктор
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor class for working with the item / класс для работы с элементом
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputEmits, P>,
    ItemConstructor: typeof Input = Input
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
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns partial classes object / частичный объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / экспонируемые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('value').expose(),
      ...this.item.i('validation').expose(),
      ...this.item.i('elementItem').expose()
    } as EXPOSE
  }
}
