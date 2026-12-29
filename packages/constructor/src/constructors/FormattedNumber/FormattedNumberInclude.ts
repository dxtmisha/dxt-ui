import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { FormattedNumberPropsInclude } from './basicTypes'
import type { FormattedNumberPropsBasic } from './props'

/**
 * Embeds the FormattedNumber component into other components.
 *
 * Подключает компонент FormattedNumber внутри других компонентов.
 */
export class FormattedNumberInclude extends ComponentIncludeAbstract<
  FormattedNumberPropsInclude,
  FormattedNumberPropsBasic
> {
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'formattedNumber'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'formattedNumberAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false
}
