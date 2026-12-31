import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedNumber } from './FormattedNumber'

import type {
  FormattedNumberPropsBasic
} from './props'
import type {
  FormattedNumberClasses,
  FormattedNumberComponents,
  FormattedNumberEmits,
  FormattedNumberExpose,
  FormattedNumberSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedNumber component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedNumber.
 */
export class FormattedNumberDesign<
  COMP extends FormattedNumberComponents,
  EXPOSE extends FormattedNumberExpose,
  CLASSES extends FormattedNumberClasses,
  P extends FormattedNumberPropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedNumberEmits,
    EXPOSE,
    FormattedNumberSlots,
    CLASSES,
    P,
    FormattedNumber
  > {
  /**
   * Constructor for creating a FormattedNumberDesign instance.
   *
   * Конструктор для создания экземпляра FormattedNumberDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedNumberEmits, P>,
    ItemConstructor: typeof FormattedNumber = FormattedNumber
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
