import { isFilled } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { TagPropsInclude } from './basicTypes'
import type { TagProps } from './props'
import type { TagExpose, TagSlots } from './types'

/**
 * Embeds the Tag component inside other components.
 *
 * Подключает компонент Tag внутри других компонентов.
 */
export class TagInclude extends ComponentIncludeAbstract<
  TagPropsInclude,
  TagProps,
  TagExpose,
  TagSlots
> {
  /**
   * Checks whether tag attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Tag.
   * @param props input properties / входные свойства
   * @returns true if Tag should be rendered / true, если Tag нужно отобразить
   */
  static is(props?: TagPropsInclude): boolean {
    return isFilled(props?.tagAttrs)
  }

  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'tag'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'tagAttrs'

  /**
   * Checks whether the Tag component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент Tag.
   * @returns true if Tag should be rendered / true, если Tag нужно отобразить
   */
  override get is(): boolean {
    return TagInclude.is(this.getProps())
  }
}
