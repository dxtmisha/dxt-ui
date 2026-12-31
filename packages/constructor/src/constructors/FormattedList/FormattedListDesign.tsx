import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedList } from './FormattedList'

import type {
  FormattedListPropsBasic
} from './props'
import type {
  FormattedListClasses,
  FormattedListComponents,
  FormattedListEmits,
  FormattedListExpose,
  FormattedListSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedList component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedList.
 */
export class FormattedListDesign<
  COMP extends FormattedListComponents,
  EXPOSE extends FormattedListExpose,
  CLASSES extends FormattedListClasses,
  P extends FormattedListPropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedListEmits,
    EXPOSE,
    FormattedListSlots,
    CLASSES,
    P,
    FormattedList
  > {
  /**
   * Constructor for creating a FormattedListDesign instance.
   *
   * Конструктор для создания экземпляра FormattedListDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedListEmits, P>,
    ItemConstructor: typeof FormattedList = FormattedList
  ) {
    super(name, props, options, ItemConstructor)
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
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
}
