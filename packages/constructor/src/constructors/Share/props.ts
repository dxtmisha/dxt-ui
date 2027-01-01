import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'
import type {
  TextCopiedClipboardPropsInclude,
  TextCopyLinkPropsInclude,
  TextEmailPropsInclude,
  TextSharePropsInclude
} from '../../types/textTypes'
import type { ShareNetwork } from './basicTypes'

/** Share design token properties / Свойства дизайн-токенов Share */
type SharePropsToken = {
  // :type [!] System label / Системная метка
  vertical?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Share component / Базовые свойства компонента Share */
export type SharePropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & SkeletonPropsInclude
  & TextCopiedClipboardPropsInclude
  & TextCopyLinkPropsInclude
  & TextEmailPropsInclude
  & TextSharePropsInclude
  & {
    /** Shared address, the address of the current page by default / Адрес для отправки, по умолчанию адрес текущей страницы */
    url?: string
    /** Title of the shared page / Заголовок отправляемой страницы */
    title?: string
    /** Social networks in the display order / Социальные сети в порядке вывода */
    networks?: readonly ShareNetwork[]

    /** Hides the button of the system share dialog / Скрывает кнопку системного окна «Поделиться» */
    nativeHide?: boolean
    /** Hides the button copying the link / Скрывает кнопку копирования ссылки */
    copyHide?: boolean

    /** Icon of the system share button / Иконка кнопки системного окна */
    iconShare?: IconValue
    /** Icon of the copy button / Иконка кнопки копирования */
    iconCopy?: IconValue
    /** Icon of the copy button after copying / Иконка кнопки копирования после копирования */
    iconCopied?: IconValue
    /** Icon of the email button / Иконка кнопки отправки по почте */
    iconEmail?: IconValue

    /** Delay in milliseconds before the copied state is reset / Задержка в миллисекундах перед сбросом состояния копирования */
    delayHide?: number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ShareProps = SharePropsBasic & SharePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsShare = {
  networks: ['facebook', 'x', 'linkedin', 'telegram', 'whatsapp', 'email'] as const,
  delayHide: 2_048,
  iconShare: 'share',
  iconCopy: 'link',
  iconCopied: 'check',
  iconEmail: 'mail',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
