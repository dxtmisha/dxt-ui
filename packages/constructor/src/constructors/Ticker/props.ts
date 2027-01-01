import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'
import type {
  TextPausePropsInclude,
  TextPlayPropsInclude,
  TextTickerPropsInclude
} from '../../types/textTypes'
import type { TickerItem } from './basicTypes'

/** Ticker design token properties / Свойства дизайн-токенов Ticker */
type TickerPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the Ticker component / Базовые свойства компонента Ticker */
export type TickerPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & SkeletonPropsInclude
  & TextPausePropsInclude
  & TextPlayPropsInclude
  & TextTickerPropsInclude
  & {
    /** News of the ticker / Новости бегущей строки */
    list?: readonly TickerItem[]
    /** Label before the news, for example "Breaking" / Метка перед новостями, например «Срочно» */
    label?: string
    /** Time of one full run in seconds / Время одного полного прохода в секундах */
    duration?: number
    /** Stops the movement / Останавливает движение */
    paused?: boolean
    /** Hides the pause button / Скрывает кнопку паузы */
    controlHide?: boolean
    /** Icon of the pause button / Иконка кнопки паузы */
    iconPause?: IconValue
    /** Icon of the play button / Иконка кнопки запуска */
    iconPlay?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TickerProps = TickerPropsBasic & TickerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTicker = {
  iconPause: 'pause',
  iconPlay: 'play_arrow',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
