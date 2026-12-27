import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { SegmentControlPropsInclude } from './basicTypes'
import type { SegmentControlProps } from './props'
import type { SegmentControlExpose, SegmentControlSlots } from './types'

/**
 * Class for embedding the SegmentControl component inside other constructors.
 *
 * Класс для встраивания компонента SegmentControl внутрь других конструкторов.
 */
export class SegmentControlInclude<
  Props extends SegmentControlPropsInclude = SegmentControlPropsInclude,
  PropsExtra extends ConstrBind<SegmentControlProps> = ConstrBind<SegmentControlProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    SegmentControlExpose,
    SegmentControlSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'segmentControl'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'segmentControlAttrs'
}
