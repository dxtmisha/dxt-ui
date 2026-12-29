import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { FormattedDatePropsInclude } from './basicTypes'
import type { FormattedDatePropsBasic } from './props'

/**
 * Embeds the FormattedDate component into other components.
 *
 * Подключает компонент FormattedDate внутри других компонентов.
 */
export class FormattedDateInclude extends ComponentIncludeAbstract<
  FormattedDatePropsInclude,
  FormattedDatePropsBasic
> {
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'formattedDate'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'formattedDateAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false
}
