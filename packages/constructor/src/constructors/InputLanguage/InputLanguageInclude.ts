import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import { INPUT_COUNTRY_EXPOSE_ITEMS } from '../InputCountry/basicTypes'

import type {
  InputLanguageExposeInclude,
  InputLanguagePropsInclude
} from './basicTypes'
import type { InputLanguageProps } from './props'
import type { InputLanguageSlots } from './types'

/**
 * Class for embedding InputLanguage inside other constructors.
 *
 * Класс для встраивания InputLanguage в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child InputLanguage properties type / тип свойств дочернего InputLanguage
 */
export class InputLanguageInclude<
  Props extends InputLanguagePropsInclude = InputLanguagePropsInclude,
  PropsExtra extends InputLanguageProps = InputLanguageProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    InputLanguageExposeInclude,
    InputLanguageSlots
  > {
  /** Exposed methods proxied from InputLanguage / Методы, проксируемые из InputLanguage */
  protected override readonly exposeItems = INPUT_COUNTRY_EXPOSE_ITEMS

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'inputLanguage'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'inputLanguageAttrs'

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): InputLanguageExposeInclude {
    return {
      ...super.toExpose(),
      getInputLanguageElement: () => this.element.value
    }
  }
}
