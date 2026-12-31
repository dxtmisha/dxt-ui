import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedPlural } from './FormattedPlural'

import type {
  FormattedPluralPropsBasic
} from './props'
import type {
  FormattedPluralClasses,
  FormattedPluralComponents,
  FormattedPluralEmits,
  FormattedPluralExpose,
  FormattedPluralSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedPlural component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedPlural.
 */
export class FormattedPluralDesign<
  COMP extends FormattedPluralComponents,
  EXPOSE extends FormattedPluralExpose,
  CLASSES extends FormattedPluralClasses,
  P extends FormattedPluralPropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedPluralEmits,
    EXPOSE,
    FormattedPluralSlots,
    CLASSES,
    P,
    FormattedPlural
  > {
  /**
   * Constructor for creating a FormattedPluralDesign instance.
   *
   * Конструктор для создания экземпляра FormattedPluralDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedPluralEmits, P>,
    ItemConstructor: typeof FormattedPlural = FormattedPlural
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
