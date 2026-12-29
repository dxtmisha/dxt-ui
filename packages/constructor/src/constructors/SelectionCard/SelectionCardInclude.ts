import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { SelectionCardPropsInclude } from './basicTypes'
import type { SelectionCardProps } from './props'
import type { SelectionCardExpose, SelectionCardSlots } from './types'

/**
 * Embeds the SelectionCard component inside other components.
 *
 * Подключает компонент SelectionCard внутри других компонентов.
 */
export class SelectionCardInclude extends ComponentIncludeAbstract<
  SelectionCardPropsInclude,
  SelectionCardProps,
  SelectionCardExpose,
  SelectionCardSlots
> {
  /**
   * Checks whether selection card attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для SelectionCard.
   * @param props input properties / входные свойства
   * @returns true if SelectionCard should be rendered / true, если SelectionCard нужно отобразить
   */
  static is(props?: SelectionCardPropsInclude): boolean {
    return Boolean(props?.selectionCardAttrs)
  }

  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement: boolean = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'selectionCard'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'selectionCardAttrs'

  /**
   * Checks whether the SelectionCard component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент SelectionCard.
   * @returns true if SelectionCard should be rendered / true, если SelectionCard нужно отобразить
   */
  override get is(): boolean {
    return SelectionCardInclude.is(this.getProps())
  }
}
