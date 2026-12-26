import type { ConstrBind, ListList } from '@dxtmisha/functional'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { ChipPropsBasic, ChipPropsInclude } from '../Chip'
import type { ChipGroupList } from '../ChipGroup'

import type { EnabledProps } from '../../types/enabledTypes'
import type { TextCancelPropsInclude } from '../../types/textTypes'

type SelectValuePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties for the SelectValue component.
 *
 * Базовые свойства компонента SelectValue.
 */
export type SelectValuePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Chip extends ChipPropsBasic = ChipPropsBasic
> = EnabledProps
  & ChipPropsInclude<Chip>
  & TextCancelPropsInclude
  & {
  /** Value/ Значения */
  /** Placeholder text/ Текст плейсхолдера */
    placeholder?: string
    /** Current selected value/ Текущее выбранное значение */
    value?: ListList | ChipGroupList<Chip>

    /** Style/ Стили */
    /** Whether multiple selection is enabled/ Включен ли множественный выбор */
    multiple?: boolean

    /** Whether to show the icon/ Показывать ли иконку */
    iconShow?: boolean
    /** Additional attributes for the icon/ Дополнительные атрибуты для иконки */
    iconAttrs?: ConstrBind<Icon>

    /** Icon for the cancel/ Иконка для отмены */
    iconCancel?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SelectValueProps = SelectValuePropsBasic & SelectValuePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSelectValue = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
