import { type SkeletonItemPropsBasic, defaultsSkeletonItem } from '@dxtmisha/constructor/SkeletonItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  text?: boolean
  textVariant?: boolean
  background?: boolean
  backgroundVariant?: boolean
  border?: boolean
  borderVariant?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type SkeletonItemProps = SkeletonItemPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSkeletonItem,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
