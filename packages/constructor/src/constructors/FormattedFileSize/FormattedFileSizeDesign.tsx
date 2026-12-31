import type { ConstrOptions } from '@dxtmisha/functional'

import { FormattedDesignAbstract } from '../../classes/FormattedDesignAbstract'
import { FormattedFileSize } from './FormattedFileSize'

import type {
  FormattedFileSizePropsBasic
} from './props'
import type {
  FormattedFileSizeClasses,
  FormattedFileSizeComponents,
  FormattedFileSizeEmits,
  FormattedFileSizeExpose,
  FormattedFileSizeSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedFileSize component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedFileSize.
 */
export class FormattedFileSizeDesign<
  COMP extends FormattedFileSizeComponents,
  EXPOSE extends FormattedFileSizeExpose,
  CLASSES extends FormattedFileSizeClasses,
  P extends FormattedFileSizePropsBasic
> extends FormattedDesignAbstract<
    COMP,
    FormattedFileSizeEmits,
    EXPOSE,
    FormattedFileSizeSlots,
    CLASSES,
    P,
    FormattedFileSize
  > {
  /**
   * Constructor for creating a FormattedFileSizeDesign instance.
   *
   * Конструктор для создания экземпляра FormattedFileSizeDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedFileSizeEmits, P>,
    ItemConstructor: typeof FormattedFileSize = FormattedFileSize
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
