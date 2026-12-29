import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ResultPropsInclude } from './basicTypes'
import type { ResultProps } from './props'
import type { ResultExpose, ResultSlots } from './types'

/**
 * Embeds the Result component inside other components.
 *
 * Подключает компонент Result внутри других компонентов.
 */
export class ResultInclude extends ComponentIncludeAbstract<
  ResultPropsInclude,
  ResultProps,
  ResultExpose,
  ResultSlots
> {
  /**
   * Checks whether result attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Result.
   * @param props input properties / входные свойства
   * @returns true if Result should be rendered / true, если Result нужно отобразить
   */
  static is(props?: ResultPropsInclude): boolean {
    return Boolean(props?.resultAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'result'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'resultAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /**
   * Checks whether the Result component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент Result.
   * @returns true if Result should be displayed / true, если компонент Result должен отображаться
   */
  override get is(): boolean {
    return ResultInclude.is(this.getProps())
  }
}
