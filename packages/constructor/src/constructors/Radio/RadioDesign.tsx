import {
  type ConstrOptions
} from '@dxtmisha/functional'

import { Radio } from './Radio'
import { CheckboxDesign } from '../Checkbox'

import {
  type RadioPropsBasic
} from './props'
import {
  type RadioClasses,
  type RadioComponents,
  type RadioEmits,
  type RadioExpose
} from './types'

/**
 * Design constructor class for the Radio component.
 *
 * Класс конструктора дизайна для компонента Radio.
 * @template COMP Connected components map / Карта подключённых компонентов
 * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P Input properties interface / Интерфейс входных свойств
 */
export class RadioDesign<
  COMP extends RadioComponents,
  EXPOSE extends RadioExpose,
  CLASSES extends RadioClasses,
  P extends RadioPropsBasic
> extends CheckboxDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /**
   * Constructor
   *
   * Конструктор
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, RadioEmits, P>,
    ItemConstructor: typeof Radio = Radio
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }

  /**
   * Omits the hidden fallback input for radio controls so sibling radio buttons sharing a `name`
   * do not corrupt native HTML `FormData` submissions with duplicate fallback values.
   *
   * Исключает скрытый fallback input для радиокнопок, чтобы соседние радиокнопки с общим `name`
   * не искажали отправку нативного HTML `FormData` дублирующимися значениями по умолчанию.
   * @returns undefined / undefined
   */
  override readonly renderInputHidden = (): undefined => {
    return undefined
  }
}
