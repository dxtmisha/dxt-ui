import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedUnit } from './FormattedUnit'

import type {
  FormattedUnitPropsBasic
} from './props'
import type {
  FormattedUnitClasses,
  FormattedUnitComponents,
  FormattedUnitEmits,
  FormattedUnitExpose,
  FormattedUnitSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedUnit component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedUnit.
 */
export class FormattedUnitDesign<
  COMP extends FormattedUnitComponents,
  EXPOSE extends FormattedUnitExpose,
  CLASSES extends FormattedUnitClasses,
  P extends FormattedUnitPropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedUnitEmits,
    EXPOSE,
    FormattedUnitSlots,
    CLASSES,
    P,
    FormattedUnit
  > {
  /**
   * Constructor for creating a FormattedUnitDesign instance.
   *
   * Конструктор для создания экземпляра FormattedUnitDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedUnitEmits, P>,
    ItemConstructor: typeof FormattedUnit = FormattedUnit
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
