import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedGeo } from './FormattedGeo'

import type {
  FormattedGeoPropsBasic
} from './props'
import type {
  FormattedGeoClasses,
  FormattedGeoComponents,
  FormattedGeoEmits,
  FormattedGeoExpose,
  FormattedGeoSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedGeo component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedGeo.
 */
export class FormattedGeoDesign<
  COMP extends FormattedGeoComponents,
  EXPOSE extends FormattedGeoExpose,
  CLASSES extends FormattedGeoClasses,
  P extends FormattedGeoPropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedGeoEmits,
    EXPOSE,
    FormattedGeoSlots,
    CLASSES,
    P,
    FormattedGeo
  > {
  /**
   * Constructor for creating a FormattedGeoDesign instance.
   *
   * Конструктор для создания экземпляра FormattedGeoDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedGeoEmits, P>,
    ItemConstructor: typeof FormattedGeo = FormattedGeo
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
