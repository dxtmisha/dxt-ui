import type { ConstrBind } from '@dxtmisha/functional'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { DescriptionProps } from '../../types/descriptionTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { SchemaPropsInclude } from '../../types/schemaTypes'
import type { TextCopiedClipboardPropsInclude, TextCopyPropsInclude } from '../../types/textTypes'
import type { DescriptionsItem } from './basicTypes'

/** Descriptions design token properties / Свойства дизайн-токенов Descriptions */
type DescriptionsPropsToken = {
  // :type [!] System label / Системная метка
  layout?: 'horizontal' | 'vertical'
  bordered?: boolean
  dotted?: boolean
  striped?: boolean
  compact?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Descriptions component / Базовые свойства компонента Descriptions */
export type DescriptionsPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = AriaLabelPropsInclude
  & DescriptionProps
  & LabelProps
  & SchemaPropsInclude
  & SkeletonPropsInclude
  & TextCopiedClipboardPropsInclude
  & TextCopyPropsInclude
  & {
    /** Key-value items list / Список записей «ключ — значение» */
    items?: readonly DescriptionsItem[]
    /** Number of columns in the grid (1..6) / Количество колонок в сетке (1..6) */
    columns?: number
    /** Appends a colon after each term label / Добавляет двоеточие после названия характеристики */
    colon?: boolean
    /** Icon for the copy button / Иконка кнопки копирования */
    iconCopy?: IconValue<Icon>
    /** Icon shown after copying succeeds / Иконка после успешного копирования */
    iconCopied?: IconValue<Icon>
    /** Additional attributes for embedded Icon components / Дополнительные атрибуты встроенных иконок */
    iconAttrs?: ConstrBind<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type DescriptionsProps = DescriptionsPropsBasic & DescriptionsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsDescriptions = {
  columns: 1,
  colon: false,
  iconCopy: 'content_copy',
  iconCopied: 'check',
  ...{
    // :default [!] System label / Системная метка
    layout: 'horizontal'
    // :default [!] System label / Системная метка
  }
}
