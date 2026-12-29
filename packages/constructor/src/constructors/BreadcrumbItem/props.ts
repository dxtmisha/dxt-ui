import type { IconLitePropsInclude, IconPropsBasic } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { EnabledProps } from '../../types/enabledTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { SchemaPropsInclude } from '../../types/schemaTypes'

/** Token properties generated from properties.json / Токен-свойства, сгенерированные из properties.json */
type BreadcrumbItemPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  back?: boolean
  // :type [!] System label / Системная метка
}

/** Base properties for BreadcrumbItem component / Базовые свойства для компонента BreadcrumbItem */
export type BreadcrumbItemPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = LabelProps
  & IconLitePropsInclude<Icon>
  & EnabledProps
  & EventClickProps
  & SchemaPropsInclude
  & SkeletonPropsInclude
  & {
    /** Left arrow icon / Иконка стрелки влево */
    iconArrowLeft?: string
    /** Right arrow icon / Иконка стрелки вправо */
    iconArrowRight?: string
  }

/**
 * Type describing incoming properties /
 * Тип, описывающий входящие свойства
 */
export type BreadcrumbItemProps = BreadcrumbItemPropsBasic & BreadcrumbItemPropsToken

/**
 * Default value for property /
 * Значение по умолчанию для свойства
 */
export const defaultsBreadcrumbItem: BreadcrumbItemProps = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
