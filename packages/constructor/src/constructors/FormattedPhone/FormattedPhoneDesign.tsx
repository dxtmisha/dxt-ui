import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedPhone } from './FormattedPhone'

import type {
  FormattedPhonePropsBasic
} from './props'
import type {
  FormattedPhoneClasses,
  FormattedPhoneComponents,
  FormattedPhoneEmits,
  FormattedPhoneExpose,
  FormattedPhoneSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedPhone component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedPhone.
 */
export class FormattedPhoneDesign<
  COMP extends FormattedPhoneComponents,
  EXPOSE extends FormattedPhoneExpose,
  CLASSES extends FormattedPhoneClasses,
  P extends FormattedPhonePropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedPhoneEmits,
    EXPOSE,
    FormattedPhoneSlots,
    CLASSES,
    P,
    FormattedPhone
  > {
  /**
   * Constructor for creating a FormattedPhoneDesign instance.
   *
   * Конструктор для создания экземпляра FormattedPhoneDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedPhoneEmits, P>,
    ItemConstructor: typeof FormattedPhone = FormattedPhone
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
