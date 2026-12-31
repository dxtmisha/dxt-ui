import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedPercent } from './FormattedPercent'

import type {
  FormattedPercentPropsBasic
} from './props'
import type {
  FormattedPercentClasses,
  FormattedPercentComponents,
  FormattedPercentEmits,
  FormattedPercentExpose,
  FormattedPercentSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedPercent component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedPercent.
 */
export class FormattedPercentDesign<
  COMP extends FormattedPercentComponents,
  EXPOSE extends FormattedPercentExpose,
  CLASSES extends FormattedPercentClasses,
  P extends FormattedPercentPropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedPercentEmits,
    EXPOSE,
    FormattedPercentSlots,
    CLASSES,
    P,
    FormattedPercent
  > {
  /**
   * Constructor for creating a FormattedPercentDesign instance.
   *
   * Конструктор для создания экземпляра FormattedPercentDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedPercentEmits, P>,
    ItemConstructor: typeof FormattedPercent = FormattedPercent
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
