import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { NavigationRailPropsInclude } from './basicTypes'
import type { NavigationRailProps } from './props'
import type { NavigationRailExpose, NavigationRailSlots } from './types'

/**
 * Inclusion class for rendering NavigationRail inside other components.
 *
 * Класс-включение для рендеринга NavigationRail внутри других компонентов.
 * @template Props parent properties / свойства родительского компонента
 * @template PropsExtra extra NavigationRail properties / дополнительные свойства NavigationRail
 */
export class NavigationRailInclude<
  Props extends NavigationRailPropsInclude = NavigationRailPropsInclude,
  PropsExtra extends NavigationRailProps = NavigationRailProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    NavigationRailExpose,
    NavigationRailSlots
  > {
  /** Component sub-name / Дополнительное имя компонента */
  protected readonly name = 'navigationRail'
  /** Property name containing raw attributes / Имя свойства, содержащего сырые атрибуты */
  protected readonly propsAttrsName = 'navigationRailAttrs'
}
