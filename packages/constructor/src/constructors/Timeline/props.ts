import type { ConstrBind } from '@dxtmisha/functional'

import type { IconPropsBasic } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { TextLoadingPropsInclude } from '../../types/textTypes'
import type { TimelineItem } from './basicTypes'

/** Timeline design token properties / Свойства дизайн-токенов Timeline */
type TimelinePropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'vertical' | 'horizontal'
  align?: 'start' | 'alternate' | 'end'
  compact?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Timeline component / Базовые свойства компонента Timeline */
export type TimelinePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = AriaLabelPropsInclude
  & SkeletonPropsInclude
  & TextLoadingPropsInclude
  & {
    /** Timeline entries list / Список событий таймлайна */
    items?: readonly TimelineItem[]
    /** Reverses item display order / Отображает записи в обратном порядке */
    reverse?: boolean
    /** Appends a pulsing pending node (pass string to display a label) / Добавляет ожидающий узел (строка задаёт подпись) */
    pending?: boolean | string
    /** Additional attributes for embedded Icon components / Дополнительные атрибуты встроенных иконок */
    iconAttrs?: ConstrBind<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TimelineProps = TimelinePropsBasic & TimelinePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTimeline = {
  ...{
    // :default [!] System label / Системная метка
    direction: 'vertical',
    align: 'start'
    // :default [!] System label / Системная метка
  }
}
