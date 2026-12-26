import type { PrefixProps } from '../../types/prefixTypes'
import type { SuffixProps } from '../../types/suffixTypes'
import type { CaptionProps } from '../../types/captionTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { TextCancelPropsInclude } from '../../types/textTypes'
import type { EventClickProps } from '../../types/eventClickTypes'

import type { IconPropsBasic, IconTrailingPropsInclude, IconValue } from '../Icon'
import type { ProgressPropsBasic, ProgressPropsInclude } from '../Progress'
import type { FieldLabelPropsBasic, FieldLabelPropsInclude } from '../FieldLabel'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { FieldMessagePropsBasic, FieldMessagePropsInclude } from '../FieldMessage'
import type { SkeletonPropsInclude } from '../Skeleton'

type FieldPropsToken = {
  // :type [!] System label / Системная метка
  focus?: boolean
  disabled?: boolean
  selected?: boolean
  readonly?: boolean
  block?: boolean
  isValue?: boolean
  basic?: boolean
  boxed?: boolean
  tonal?: boolean
  filled?: boolean
  outlined?: boolean
  classic?: boolean
  arrowCarousel?: boolean
  arrowStepper?: boolean
  arrowAlign?: 'center' | 'right' | 'left'
  cancel?: 'auto' | 'always' | 'none'
  align?: 'center' | 'right' | 'left'
  width?: string | 'custom'
  // :type [!] System label / Системная метка
}

/**
 * Basic properties type for the Field component.
 *
 * Базовый тип свойств для компонента Field.
 */
export type FieldPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic
> = IconTrailingPropsInclude<Icon>
  & PrefixProps
  & SuffixProps
  & CaptionProps
  & FieldLabelPropsInclude<FieldLabel, FieldCounter>
  & FieldMessagePropsInclude<FieldMessage, FieldCounter>
  & ProgressPropsInclude<Progress>
  & EnabledProps
  & EventClickProps
  & SkeletonPropsInclude
  & TextCancelPropsInclude
  & {
    /** Status / Статус */
    /** Whether the previous button is disabled / Отключена ли кнопка «Назад» */
    disabledPrevious?: boolean
    /** Whether the next button is disabled / Отключена ли кнопка «Вперед» */
    disabledNext?: boolean

    /** Style / Стили */
    /** Unique identifier for the field / Уникальный идентификатор для поля */
    id?: string | number
    /** Display text used to size the scoreboard spacer when no `[data-length]` input exists / Отображаемый текст для расчёта ширины распорки scoreboard при отсутствии поля `[data-length]` */
    spaceValue?: string

    /** Whether the counter is positioned at the top (works only in the classic style) / Находится ли счетчик сверху (работает только в стиле classic) */
    counterTop?: boolean

    /** Whether to show the cancel button / Показывать ли кнопку отмены */
    cancelShow?: boolean

    /** Icon for the left arrow / Иконка для стрелки влево */
    iconArrowLeft?: IconValue<Icon>
    /** Icon for the right arrow / Иконка для стрелки вправо */
    iconArrowRight?: IconValue<Icon>
    /** Icon for the plus action / Иконка для действия «плюс» */
    iconPlus?: IconValue<Icon>
    /** Icon for the minus action / Иконка для действия «минус» */
    iconMinus?: IconValue<Icon>
    /** Icon for the close action / Иконка для действия закрытия */
    iconClose?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FieldProps = FieldPropsBasic & FieldPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsField = {
  ...{
    // :default [!] System label / Системная метка
    arrowAlign: 'right',
    cancel: 'auto'
    // :default [!] System label / Системная метка
  }
}
