// ai-none

import { isFilled, isFilledOrNumber } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { LinkPropsInclude } from './basicTypes'
import type { LinkPropsBasic } from './props'
import type { LinkExpose, LinkSlots } from './types'

/**
 * LinkInclude class provides functionality for conditionally rendering a Link component
 * within other components. It manages visibility detection and attribute forwarding via `linkAttrs`.
 *
 * Класс LinkInclude предоставляет функциональность для условного рендеринга компонента
 * ссылки внутри других компонентов. Управляет определением видимости и передачей атрибутов через `linkAttrs`.
 */
export class LinkInclude<
  Props extends LinkPropsInclude = LinkPropsInclude,
  PropsExtra extends LinkPropsBasic = LinkPropsBasic
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    LinkExpose,
    LinkSlots
  > {
  /** Name of the component for style prefixing and resolution / Имя компонента для префикса стилей и разрешения */
  protected override readonly name = 'link'

  /** Key name for passing additional attributes / Имя ключа для передачи дополнительных атрибутов */
  protected override readonly propsAttrsName = 'linkAttrs'

  /** Determines whether to initialize the element reference during binding / Определяет, нужно ли инициализировать ссылку на элемент при привязке */
  protected override readonly hasInitElement: boolean = false

  /**
   * Checks whether the link should be displayed.
   *
   * Проверяет, нужно ли отображать ссылку.
   * @returns check result / результат проверки
   */
  override get is(): boolean {
    const binds = this.binds.value

    return (
      isFilledOrNumber(binds.label)
      || isFilled(binds.icon)
      || isFilled(binds.iconTrailing)
    )
  }
}
