import type { NumberOrString } from '@dxtmisha/functional'

import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type {
  TextCodeSamplePropsInclude,
  TextCopiedClipboardPropsInclude,
  TextCopyPropsInclude
} from '../../types/textTypes'

/** Snippet design token properties / Свойства дизайн-токенов Snippet */
type SnippetPropsToken = {
  // :type [!] System label / Системная метка
  code?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Snippet component / Базовые свойства компонента Snippet */
export type SnippetPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & SkeletonPropsInclude
  & TextCodeSamplePropsInclude
  & TextCopiedClipboardPropsInclude
  & TextCopyPropsInclude
  & {
    // Value
    /** Text that is displayed and copied to the clipboard / Текст, который отображается и копируется в буфер обмена */
    value?: NumberOrString

    // Icon
    /** Icon of the copy button after copying / Иконка кнопки копирования после копирования */
    iconCopied?: IconValue<Icon>
    /** Icon of the copy button / Иконка кнопки копирования */
    iconCopy?: IconValue<Icon>

    // Status
    /** Delay in milliseconds before the copied state is reset / Задержка в миллисекундах перед сбросом состояния копирования */
    delayHide?: number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SnippetProps = SnippetPropsBasic & SnippetPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSnippet = {
  delayHide: 2_048,
  iconCopied: 'check',
  iconCopy: 'content_copy',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
