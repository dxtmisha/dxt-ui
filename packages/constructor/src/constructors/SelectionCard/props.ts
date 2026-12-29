import type { ConstrBind } from '@dxtmisha/functional'

import type { BadgePropsBasic } from '../Badge'
import type { IconPropsBasic, IconPropsInclude } from '../Icon'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { DescriptionProps } from '../../types/descriptionTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { ModelProps, ModelPropsSelected } from '../../types/modelTypes'
import type { SelectionCardValue } from './basicTypes'

/** SelectionCard design token properties / Свойства дизайн-токенов SelectionCard */
type SelectionCardPropsToken = {
  // :type [!] System label / Системная метка
  indicatorPosition?: 'start' | 'end'
  horizontal?: boolean
  compact?: boolean
  block?: boolean
  disabled?: boolean
  readonly?: boolean
  invalid?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the SelectionCard component / Базовые свойства компонента SelectionCard */
export type SelectionCardPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic
> = AriaLabelPropsInclude
  & DescriptionProps
  & EnabledProps
  & Omit<IconPropsInclude<Icon>, 'selected'>
  & ImagePropsInclude<Image>
  & LabelProps
  & ModelProps<boolean, boolean>
  & ModelPropsSelected<SelectionCardValue, SelectionCardValue>
  & SkeletonPropsInclude
  & {
    /** Standalone checked value / Независимое булево значение выбора */
    value?: boolean
    /** Group selected value / Значение группового выбора */
    selected?: SelectionCardValue
    /** Option value used in radio or checkbox group mode / Значение варианта в режиме группы */
    valueVariant?: string | number
    /** Native input name attribute / Атрибут name нативного поля ввода */
    name?: string
    /** Uses checkbox semantics and array group selection / Включает чекбокс-режим и выбор массива значений */
    multiple?: boolean
    /** Short secondary caption below description / Краткая дополнительная подпись */
    caption?: string
    /** Trailing header metadata (e.g., delivery price or ETA) / Метаданные справа в заголовке (например, цена доставки) */
    meta?: string
    /** Optional badge label or props / Необязательный бейдж в заголовке */
    badge?: string | number | ConstrBind<Badge>
    /** Additional attributes for embedded Badge / Дополнительные атрибуты встроенного Badge */
    badgeAttrs?: ConstrBind<Badge>
    /** Hides the visual radio/checkbox indicator / Скрывает визуальный индикатор радио/чекбокса */
    indicatorHide?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SelectionCardProps = SelectionCardPropsBasic & SelectionCardPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSelectionCard = {
  modelValue: undefined,
  value: undefined,
  ...{
    // :default [!] System label / Системная метка
    indicatorPosition: 'start'
    // :default [!] System label / Системная метка
  }
}
