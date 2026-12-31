import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedName } from './FormattedName'

import type {
  FormattedNamePropsBasic
} from './props'
import type {
  FormattedNameClasses,
  FormattedNameComponents,
  FormattedNameEmits,
  FormattedNameExpose,
  FormattedNameSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedName component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedName.
 */
export class FormattedNameDesign<
  COMP extends FormattedNameComponents,
  EXPOSE extends FormattedNameExpose,
  CLASSES extends FormattedNameClasses,
  P extends FormattedNamePropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedNameEmits,
    EXPOSE,
    FormattedNameSlots,
    CLASSES,
    P,
    FormattedName
  > {
  /**
   * Constructor for creating a FormattedNameDesign instance.
   *
   * Конструктор для создания экземпляра FormattedNameDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedNameEmits, P>,
    ItemConstructor: typeof FormattedName = FormattedName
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
