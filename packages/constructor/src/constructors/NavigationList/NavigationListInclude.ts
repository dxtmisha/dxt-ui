import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { NavigationListPropsInclude } from './basicTypes'
import type { NavigationListProps } from './props'
import type { NavigationListExpose, NavigationListSlots } from './types'

/**
 * Inclusion class for rendering NavigationList inside other components.
 *
 * Класс-включение для рендеринга NavigationList внутри других компонентов.
 * @template Props parent properties / свойства родительского компонента
 * @template PropsExtra extra NavigationList properties / дополнительные свойства NavigationList
 */
export class NavigationListInclude<
  Props extends NavigationListPropsInclude = NavigationListPropsInclude,
  PropsExtra extends NavigationListProps = NavigationListProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    NavigationListExpose,
    NavigationListSlots
  > {
  /** Component sub-name / Дополнительное имя компонента */
  protected readonly name = 'navigationList'
  /** Property name containing raw attributes / Имя свойства, содержащего сырые атрибуты */
  protected readonly propsAttrsName = 'navigationListAttrs'
}
