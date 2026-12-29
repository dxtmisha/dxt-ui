import type { NumberOrString } from '@dxtmisha/functional'

import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { IconPropsBasic, IconPropsInclude, IconValue } from '../Icon'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { DescriptionProps } from '../../types/descriptionTypes'
import type { LabelProps } from '../../types/labelTypes'

/** Result design token properties / Свойства дизайн-токенов Result */
type ResultPropsToken = {
  // :type [!] System label / Системная метка
  status?: 'success' | 'error' | 'warning' | 'info' | 'empty'
  compact?: boolean
  bordered?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Result component / Базовые свойства компонента Result */
export type ResultPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = ActionsPropsInclude<Actions>
  & DescriptionProps
  & IconPropsInclude<Icon>
  & ImagePropsInclude<Image>
  & LabelProps
  & SkeletonPropsInclude
  & {
    /** Optional subtitle displayed below the main label / Дополнительный подзаголовок под основным заголовком */
    subtitle?: NumberOrString
    /** Default icon for success status / Иконка по умолчанию для статуса success */
    iconSuccess?: IconValue<Icon>
    /** Default icon for error status / Иконка по умолчанию для статуса error */
    iconError?: IconValue<Icon>
    /** Default icon for warning status / Иконка по умолчанию для статуса warning */
    iconWarning?: IconValue<Icon>
    /** Default icon for info status / Иконка по умолчанию для статуса info */
    iconInfo?: IconValue<Icon>
    /** Default icon for empty status / Иконка по умолчанию для статуса empty */
    iconEmpty?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ResultProps = ResultPropsBasic & ResultPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsResult = {
  iconSuccess: 'check_circle',
  iconError: 'error',
  iconWarning: 'warning',
  iconInfo: 'info',
  iconEmpty: 'inbox',
  ...{
    // :default [!] System label / Системная метка
    status: 'info'
    // :default [!] System label / Системная метка
  }
}
