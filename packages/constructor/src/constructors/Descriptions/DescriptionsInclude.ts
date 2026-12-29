import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { DescriptionsPropsInclude } from './basicTypes'
import type { DescriptionsProps } from './props'
import type { DescriptionsExpose, DescriptionsSlots } from './types'

/**
 * Embeds the Descriptions component inside other components.
 *
 * Подключает компонент Descriptions внутри других компонентов.
 */
export class DescriptionsInclude extends ComponentIncludeAbstract<
  DescriptionsPropsInclude,
  DescriptionsProps,
  DescriptionsExpose,
  DescriptionsSlots
> {
  /**
   * Checks whether descriptions attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Descriptions.
   * @param props input properties / входные свойства
   * @returns true if Descriptions should be rendered / true, если Descriptions нужно отобразить
   */
  static is(props?: Readonly<DescriptionsPropsInclude>): boolean {
    return Boolean(props?.descriptionsAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'descriptions'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'descriptionsAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /**
   * Checks whether the Descriptions component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент Descriptions.
   * @returns true if Descriptions should be displayed / true, если Descriptions нужно отобразить
   */
  override get is(): boolean {
    return DescriptionsInclude.is(this.getProps())
  }
}
