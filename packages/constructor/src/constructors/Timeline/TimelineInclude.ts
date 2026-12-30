import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { TimelinePropsInclude } from './basicTypes'
import type { TimelineProps } from './props'
import type { TimelineExpose, TimelineSlots } from './types'

/**
 * Embeds the Timeline component inside other components.
 *
 * Подключает компонент Timeline внутри других компонентов.
 */
export class TimelineInclude extends ComponentIncludeAbstract<
  TimelinePropsInclude,
  TimelineProps,
  TimelineExpose,
  TimelineSlots
> {
  /**
   * Checks whether timeline attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Timeline.
   * @param props input properties / входные свойства
   * @returns true if Timeline should be rendered / true, если Timeline нужно отобразить
   */
  static is(props?: Readonly<TimelinePropsInclude>): boolean {
    return Boolean(props?.timelineAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'timeline'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'timelineAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /**
   * Checks whether the Timeline component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент Timeline.
   * @returns true if Timeline should be displayed / true, если компонент Timeline должен отображаться
   */
  override get is(): boolean {
    return TimelineInclude.is(this.getProps())
  }
}
