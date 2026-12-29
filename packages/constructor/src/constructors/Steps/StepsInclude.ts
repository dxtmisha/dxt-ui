import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { StepsPropsInclude } from './basicTypes'
import type { StepsProps } from './props'
import type { StepsExpose, StepsSlots } from './types'

/**
 * Embeds the Steps component inside other components.
 *
 * Подключает компонент Steps внутри других компонентов.
 * @template Props input properties / входные свойства
 * @template PropsExtra additional properties / дополнительные свойства
 */
export class StepsInclude<
  Props extends StepsPropsInclude = StepsPropsInclude,
  PropsExtra extends StepsProps = StepsProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    StepsExpose,
    StepsSlots
  > {
  /**
   * Checks whether steps attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Steps.
   * @param props input properties / входные свойства
   * @returns true if Steps should be rendered / true, если Steps нужно отобразить
   */
  static is(props?: Readonly<StepsPropsInclude>): boolean {
    return Boolean(props?.stepsAttrs)
  }

  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'steps'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'stepsAttrs'

  /**
   * Checks whether the Steps component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент Steps.
   * @returns true if Steps should be displayed / true, если Steps нужно отобразить
   */
  override get is(): boolean {
    return StepsInclude.is(this.getProps())
  }
}
