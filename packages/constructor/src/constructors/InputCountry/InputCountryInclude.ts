import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import {
  INPUT_COUNTRY_EXPOSE_ITEMS,
  type InputCountryExposeInclude,
  type InputCountryPropsInclude
} from './basicTypes'
import type { InputCountryProps } from './props'
import type { InputCountrySlots } from './types'

/**
 * Class for embedding InputCountry inside other constructors.
 *
 * Класс для встраивания InputCountry в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child InputCountry properties type / тип свойств дочернего InputCountry
 */
export class InputCountryInclude<
  Props extends InputCountryPropsInclude = InputCountryPropsInclude,
  PropsExtra extends InputCountryProps = InputCountryProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    InputCountryExposeInclude,
    InputCountrySlots
  > {
  /** Exposed methods proxied from InputCountry / Методы, проксируемые из InputCountry */
  protected override readonly exposeItems = INPUT_COUNTRY_EXPOSE_ITEMS

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'inputCountry'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'inputCountryAttrs'

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): InputCountryExposeInclude {
    return {
      ...super.toExpose(),
      getInputCountryElement: () => this.element.value
    }
  }
}
