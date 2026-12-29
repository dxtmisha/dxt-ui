import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { SwatchPropsInclude } from './basicTypes'
import type { SwatchProps } from './props'
import type { SwatchExpose, SwatchSlots } from './types'

/**
 * Embeds the Swatch component inside other components.
 *
 * Подключает компонент Swatch внутри других компонентов.
 */
export class SwatchInclude extends ComponentIncludeAbstract<
  SwatchPropsInclude,
  SwatchProps,
  SwatchExpose,
  SwatchSlots
> {
  /**
   * Checks whether swatch attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Swatch.
   * @param props input properties / входные свойства
   * @returns true if Swatch should be rendered / true, если Swatch нужно отобразить
   */
  static is(props?: Readonly<SwatchPropsInclude>): boolean {
    return Boolean(props?.swatchAttrs)
  }

  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'swatch'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'swatchAttrs'

  /**
   * Whether the Swatch component should be displayed.
   *
   * Нужно ли отображать компонент Swatch.
   * @returns true if Swatch should be displayed / true, если Swatch нужно отобразить
   */
  override get is(): boolean {
    return SwatchInclude.is(this.getProps())
  }
}
