import { type ChipPropsBasic, defaultsChip } from '@dxtmisha/constructor/Chip'

import type { IconProps } from '../Icon'
import type { ProgressProps } from '../Progress'

export const propsValues = {
  // :values [!] System label / Системная метка
  adaptive: ['iconAlways', 'block', 'auto', 'iconSm', 'iconMd', 'iconLg', 'iconXl', 'icon2xl', 'fullSm', 'fullMd', 'fullLg', 'fullXl', 'full2xl'],
  container: ['iconSm', 'iconMd', 'iconLg', 'iconXl', 'icon2xl', 'fullSm', 'fullMd', 'fullLg', 'fullXl', 'full2xl'],
  textAlign: ['left', 'center', 'right', 'between'],
  labelDir: ['ltr', 'rtl'],
  size: ['xs', 'sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  focus?: boolean
  disabled?: boolean
  selected?: boolean
  readonly?: boolean
  adaptive?: 'iconAlways' | 'block' | 'auto' | 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl'
  container?: 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl'
  inverse?: boolean
  inverseContrast?: boolean
  grid?: boolean
  textAlign?: 'left' | 'center' | 'right' | 'between'
  labelDir?: 'ltr' | 'rtl'
  input?: boolean
  assistive?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  roundedFull?: boolean
  blur?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChipProps = ChipPropsBasic<IconProps, ProgressProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChip,
  ...{
    // :default [!] System label / Системная метка
    input: true,
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
