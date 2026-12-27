import type { ConstrBind } from '@dxtmisha/functional'

import type { SegmentControlProps } from './props'

/**
 * Type for including the SegmentControl component.
 *
 * Тип для подключения компонента SegmentControl.
 */
export type SegmentControlComponentInclude = {
  /** SegmentControl component / Компонент SegmentControl */
  segmentControl?: object
}

/**
 * Type for including SegmentControl properties.
 *
 * Тип для подключения свойств SegmentControl.
 */
export type SegmentControlPropsInclude<
  SegmentControl extends SegmentControlProps = SegmentControlProps
> = {
  /** Attributes forwarded to SegmentControl / Атрибуты, передаваемые в SegmentControl */
  segmentControlAttrs?: ConstrBind<SegmentControl>
}
